import { sendLovableEmail, EmailAPIError } from "@lovable.dev/email-js";
import { renderOtpEmail } from "./otp-template";

/**
 * Send the 6-digit OTP to a recipient via Lovable Emails.
 * Requires an email sender domain configured in Cloud → Emails.
 * Returns a normalized result the server function can branch on without leaking provider details.
 */
export async function sendOtpEmail(email: string, code: string): Promise<
  | { ok: true }
  | { ok: false; reason: "domain_not_ready" | "rate_limited" | "suppressed" | "send_failed"; retryAfterSeconds?: number }
> {
  const apiKey = process.env.LOVABLE_API_KEY;
  if (!apiKey) return { ok: false, reason: "domain_not_ready" };

  const senderDomain = process.env.EMAIL_SENDER_DOMAIN;
  const fromAddress =
    process.env.EMAIL_FROM_ADDRESS ??
    (senderDomain ? `verify@${senderDomain}` : undefined);

  if (!fromAddress) {
    console.warn("[otp] Email sender domain not configured yet.");
    return { ok: false, reason: "domain_not_ready" };
  }

  try {
    const { html, text } = await renderOtpEmail(code);
    const res = await sendLovableEmail(
      {
        to: email,
        from: `منصة شكاوى الإمارات <${fromAddress}>`,
        sender_domain: senderDomain,
        subject: "رمز التحقق الخاص بك - منصة شكاوى الإمارات",
        html,
        text,
        purpose: "transactional",
        label: "complaint-otp",
      },
      { apiKey },
    );
    if (!res.success) return { ok: false, reason: "send_failed" };
    return { ok: true };
  } catch (err) {
    if (err instanceof EmailAPIError) {
      if (err.code === "domain_not_verified" || err.code === "emails_disabled") {
        return { ok: false, reason: "domain_not_ready" };
      }
      if (err.status === 429) {
        return { ok: false, reason: "rate_limited", retryAfterSeconds: err.retryAfterSeconds ?? 60 };
      }
      if (err.code === "recipient_suppressed") return { ok: false, reason: "suppressed" };
    }
    console.error("[otp] send failed:", err);
    return { ok: false, reason: "send_failed" };
  }
}
