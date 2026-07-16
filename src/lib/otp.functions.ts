import { createServerFn } from "@tanstack/react-start";
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { z } from "zod";

const OTP_TTL_MS = 5 * 60 * 1000; // 5 minutes
const MAX_ATTEMPTS = 3;
const RESEND_COOLDOWN_MS = 60 * 1000; // 60s
const VERIFICATION_VALIDITY_MS = 30 * 60 * 1000; // verified state usable for 30 min

const emailSchema = z.string().trim().toLowerCase().email().max(120);

function generateCode(): string {
  // 6-digit numeric OTP using cryptographic RNG.
  const buf = randomBytes(4);
  const n = buf.readUInt32BE(0) % 1_000_000;
  return String(n).padStart(6, "0");
}

function hashCode(code: string, salt: string): string {
  return createHash("sha256").update(`${salt}:${code}`).digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ba.length !== bb.length) return false;
  return timingSafeEqual(ba, bb);
}

// ---------- Server functions ----------

export const sendVerificationCode = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => z.object({ email: emailSchema }).parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { sendOtpEmail } = await import("./email/send-otp.server");

    // Check cooldown from existing row
    const { data: existing } = await supabaseAdmin
      .from("email_otps")
      .select("last_sent_at")
      .eq("email", data.email)
      .maybeSingle();

    if (existing) {
      const elapsed = Date.now() - new Date(existing.last_sent_at as string).getTime();
      if (elapsed < RESEND_COOLDOWN_MS) {
        return {
          ok: false as const,
          reason: "cooldown" as const,
          retryAfterSeconds: Math.ceil((RESEND_COOLDOWN_MS - elapsed) / 1000),
        };
      }
    }

    const code = generateCode();
    const salt = randomBytes(16).toString("hex");
    const codeHash = hashCode(code, salt);
    const now = new Date();
    const expiresAt = new Date(now.getTime() + OTP_TTL_MS);

    // Send email BEFORE persisting so a delivery failure doesn't leave a stale row.
    const sendResult = await sendOtpEmail(data.email, code);
    if (!sendResult.ok) {
      return {
        ok: false as const,
        reason: sendResult.reason,
        retryAfterSeconds: sendResult.retryAfterSeconds,
      };
    }

    const { error: upsertError } = await supabaseAdmin
      .from("email_otps")
      .upsert(
        {
          email: data.email,
          code_hash: codeHash,
          salt,
          created_at: now.toISOString(),
          expires_at: expiresAt.toISOString(),
          last_sent_at: now.toISOString(),
          attempts: 0,
          verified_at: null,
        },
        { onConflict: "email" },
      );

    if (upsertError) {
      console.error("[otp] upsert failed:", upsertError);
      return { ok: false as const, reason: "send_failed" as const };
    }

    return { ok: true as const, expiresInSeconds: Math.floor(OTP_TTL_MS / 1000) };
  });

export const verifyCode = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) =>
    z
      .object({
        email: emailSchema,
        code: z.string().trim().regex(/^\d{6}$/),
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: row, error } = await supabaseAdmin
      .from("email_otps")
      .select("code_hash, salt, expires_at, attempts, verified_at")
      .eq("email", data.email)
      .maybeSingle();

    if (error || !row) {
      return { ok: false as const, reason: "not_requested" as const };
    }

    if (row.verified_at) {
      return { ok: true as const, verifiedAt: row.verified_at as string };
    }

    const expired = new Date(row.expires_at as string).getTime() < Date.now();
    if (expired) return { ok: false as const, reason: "expired" as const };

    if ((row.attempts as number) >= MAX_ATTEMPTS) {
      return { ok: false as const, reason: "too_many_attempts" as const };
    }

    const expectedHash = hashCode(data.code, row.salt as string);
    const matches = safeEqual(expectedHash, row.code_hash as string);

    if (!matches) {
      const newAttempts = (row.attempts as number) + 1;
      await supabaseAdmin
        .from("email_otps")
        .update({ attempts: newAttempts })
        .eq("email", data.email);
      const remaining = MAX_ATTEMPTS - newAttempts;
      return {
        ok: false as const,
        reason: remaining <= 0 ? ("too_many_attempts" as const) : ("wrong_code" as const),
        remainingAttempts: Math.max(0, remaining),
      };
    }

    const verifiedAt = new Date().toISOString();
    await supabaseAdmin
      .from("email_otps")
      .update({ verified_at: verifiedAt })
      .eq("email", data.email);

    return { ok: true as const, verifiedAt };
  });

/**
 * Server-only helper (not a server function) used by the complaint submit flow.
 * Confirms the email was verified within the validity window.
 */
export async function assertEmailVerified(email: string): Promise<
  | { ok: true; verifiedAt: string; attempts: number }
  | { ok: false; reason: "not_verified" | "verification_expired" }
> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data: row } = await supabaseAdmin
    .from("email_otps")
    .select("verified_at, attempts")
    .eq("email", email.toLowerCase())
    .maybeSingle();
  if (!row || !row.verified_at) return { ok: false, reason: "not_verified" };
  const verifiedAt = new Date(row.verified_at as string).getTime();
  if (Date.now() - verifiedAt > VERIFICATION_VALIDITY_MS) {
    return { ok: false, reason: "verification_expired" };
  }
  return { ok: true, verifiedAt: row.verified_at as string, attempts: row.attempts as number };
}
