/**
 * Email verification service — thin UI-facing wrapper around server functions.
 * Keeps UI decoupled from the underlying provider (Lovable Emails today,
 * swappable later without touching components).
 */
import { sendVerificationCode as sendFn, verifyCode as verifyFn } from "@/lib/otp.functions";

export type SendResult =
  | { ok: true; expiresInSeconds: number }
  | { ok: false; reason: SendFailureReason; retryAfterSeconds?: number };

export type SendFailureReason =
  | "cooldown"
  | "domain_not_ready"
  | "rate_limited"
  | "suppressed"
  | "send_failed";

export type VerifyResult =
  | { ok: true; verifiedAt: string }
  | { ok: false; reason: VerifyFailureReason; remainingAttempts?: number };

export type VerifyFailureReason =
  | "not_requested"
  | "expired"
  | "wrong_code"
  | "too_many_attempts";

export async function sendVerificationCode(email: string): Promise<SendResult> {
  return (await sendFn({ data: { email } })) as SendResult;
}

export async function resendCode(email: string): Promise<SendResult> {
  return sendVerificationCode(email);
}

export async function verifyCode(email: string, code: string): Promise<VerifyResult> {
  return (await verifyFn({ data: { email, code } })) as VerifyResult;
}

// Arabic error messages surfaced to users.
export const ERROR_MESSAGES: Record<SendFailureReason | VerifyFailureReason, string> = {
  cooldown: "يرجى الانتظار قبل طلب رمز جديد",
  domain_not_ready: "خدمة البريد قيد الإعداد، يرجى المحاولة لاحقاً",
  rate_limited: "تم تجاوز الحد المسموح، حاول بعد قليل",
  suppressed: "لا يمكن الإرسال إلى هذا البريد",
  send_failed: "تعذّر إرسال البريد، حاول لاحقاً",
  not_requested: "لم يتم طلب رمز، أرسل رمزاً أولاً",
  expired: "انتهت صلاحية الرمز، يرجى طلب رمز جديد",
  wrong_code: "الرمز غير صحيح، يمكنك إعادة المحاولة",
  too_many_attempts: "تجاوزت عدد المحاولات المسموح، اطلب رمزاً جديداً",
};
