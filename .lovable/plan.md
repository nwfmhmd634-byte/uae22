
## Overview
Add a 6-digit email OTP step to the complaint form. User fills the form → clicks "إرسال رمز التحقق" → enters code → then final "إرسال البلاغ" is enabled. Google Sheets receives verification fields alongside existing tracking.

## Prerequisites (one-time setup)
1. **Enable Lovable Cloud** — required for database (OTP store) and email sending.
2. **Set up email sender domain** (Cloud → Emails) — the user must own a domain; without it, emails cannot leave. The system will scaffold everything else, but sends will only succeed after DNS verifies.

## Architecture

### Database (single table)
`public.email_otps` — stores hashed OTPs, replacing prior entry per email on resend.
- `email` (text, PK), `code_hash` (text), `created_at`, `expires_at`, `attempts` (int), `verified_at` (nullable), `last_sent_at`
- No `anon` grants. Access via server functions using `supabaseAdmin` (never exposed).

### Server functions (`src/lib/otp.functions.ts`)
- `sendVerificationCode({ email })` — 60s cooldown check → generate 6-digit code → SHA-256 hash → upsert row (invalidates prior) → send email via `sendTemplateEmail`
- `verifyCode({ email, code })` — check expiry (5 min) & attempts (< 3) → compare hash → mark `verified_at`
- Both return safe result shapes with Arabic error keys.

### Service layer (`src/services/emailVerification/index.ts`)
Thin wrapper calling the server fns via `useServerFn`, so UI stays decoupled:
```
sendVerificationCode(email) / verifyCode(email, code) / resendCode(email)
```

### Email template
`src/lib/email-templates/otp-verification.tsx` — Arabic RTL, brand-consistent, 6-digit code prominent, 5-min expiry note.

### UI changes (`src/components/ComplaintForm.tsx`)
- After valid form fields, show **"إرسال رمز التحقق"** button (validates form first).
- On click → call service → replace button with a card containing:
  - Success text "تم إرسال رمز التحقق..."
  - 6 separate boxes (auto-advance, paste-friendly, LTR digits)
  - Resend button with 60s countdown
  - Verify button
- On success → green badge "✓ تم التحقق من البريد الإلكتروني", lock the email input, enable **"إرسال البلاغ"**.
- Changing email after verification → resets verification state.
- Final submit rejects with "يرجى التحقق من البريد الإلكتروني قبل إرسال البلاغ" if `emailVerified === false`.

### Complaint submission changes (`src/lib/complaint.functions.ts`)
- Accept `verificationTime` from client.
- Re-check `email_otps.verified_at` server-side (defense-in-depth); reject if not verified within last 30 min.
- Add 3 new columns to Google Sheets header (auto-migrated by existing `ensureSheetAndHeaders`):
  - `تم التحقق من البريد` (Yes/No)
  - `وقت التحقق`
  - `عدد محاولات التحقق`

## Security
- OTP hashed (SHA-256 + per-row salt) before storage
- Max 3 verify attempts, then row locked until next `sendVerificationCode`
- 60s resend cooldown enforced server-side (not client-only)
- 5-min expiry
- Timing-safe hash comparison
- All secrets server-side only

## Error messages (Arabic)
- بريد إلكتروني غير صحيح
- انتهت صلاحية الرمز، يرجى طلب رمز جديد
- الرمز غير صحيح، يمكنك إعادة المحاولة
- تجاوزت عدد المحاولات المسموح، اطلب رمزاً جديداً
- تعذّر إرسال البريد، حاول لاحقاً
- يرجى الانتظار قبل طلب رمز جديد (Xث)

## Files to create/edit
**Create:**
- `supabase/migrations/<ts>_email_otps.sql`
- `src/lib/otp.functions.ts`
- `src/lib/email-templates/otp-verification.tsx`
- `src/services/emailVerification/index.ts`
- `src/components/OtpVerification.tsx`

**Edit:**
- `src/components/ComplaintForm.tsx` (integrate OTP step)
- `src/lib/complaint.functions.ts` (add verification columns + server check)
- `src/lib/email-templates/registry.ts` (register new template — will be auto-scaffolded)

Approve to proceed — I'll enable Lovable Cloud, then scaffold email templates, then build the full flow.
