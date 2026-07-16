import { useEffect, useRef, useState, type ClipboardEvent, type KeyboardEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, Mail, RotateCcw } from "lucide-react";
import {
  sendVerificationCode,
  verifyCode as verifyCodeSvc,
  ERROR_MESSAGES,
  type SendFailureReason,
  type VerifyFailureReason,
} from "@/services/emailVerification";

type Status = "idle" | "sending" | "sent" | "verifying" | "verified";

interface Props {
  email: string;
  disabled?: boolean;
  onVerified: () => void;
  onReset: () => void;
  verified: boolean;
}

const RESEND_SECONDS = 60;

export function OtpVerification({ email, disabled, onVerified, onReset, verified }: Props) {
  const [status, setStatus] = useState<Status>(verified ? "verified" : "idle");
  const [digits, setDigits] = useState<string[]>(() => Array(6).fill(""));
  const [error, setError] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setInterval(() => setCooldown((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [cooldown]);

  useEffect(() => {
    if (verified) setStatus("verified");
  }, [verified]);

  const handleSend = async () => {
    setError(null);
    setStatus("sending");
    const res = await sendVerificationCode(email);
    if (res.ok) {
      setStatus("sent");
      setDigits(Array(6).fill(""));
      setCooldown(RESEND_SECONDS);
      setTimeout(() => inputsRef.current[0]?.focus(), 60);
    } else {
      setStatus("idle");
      const reason = res.reason as SendFailureReason;
      const base = ERROR_MESSAGES[reason] ?? "تعذّر الإرسال";
      setError(res.retryAfterSeconds ? `${base} (${res.retryAfterSeconds}ث)` : base);
      if (reason === "cooldown" && res.retryAfterSeconds) {
        setCooldown(res.retryAfterSeconds);
        setStatus("sent");
      }
    }
  };

  const handleVerify = async (fullCode?: string) => {
    const code = fullCode ?? digits.join("");
    if (code.length !== 6) return;
    setError(null);
    setStatus("verifying");
    const res = await verifyCodeSvc(email, code);
    if (res.ok) {
      setStatus("verified");
      onVerified();
    } else {
      setStatus("sent");
      const reason = res.reason as VerifyFailureReason;
      let msg = ERROR_MESSAGES[reason] ?? "خطأ";
      if (reason === "wrong_code" && typeof res.remainingAttempts === "number") {
        msg += ` (المحاولات المتبقية: ${res.remainingAttempts})`;
      }
      setError(msg);
      setDigits(Array(6).fill(""));
      inputsRef.current[0]?.focus();
    }
  };

  const setDigit = (i: number, val: string) => {
    const v = val.replace(/\D/g, "").slice(-1);
    setDigits((prev) => {
      const next = [...prev];
      next[i] = v;
      return next;
    });
    if (v && i < 5) inputsRef.current[i + 1]?.focus();
    if (v && i === 5) {
      // Auto-submit when the last digit is entered.
      const complete = [...digits.slice(0, 5), v].join("");
      if (complete.length === 6) void handleVerify(complete);
    }
  };

  const onKeyDown = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[i] && i > 0) {
      inputsRef.current[i - 1]?.focus();
    }
    if (e.key === "ArrowLeft" && i > 0) inputsRef.current[i - 1]?.focus();
    if (e.key === "ArrowRight" && i < 5) inputsRef.current[i + 1]?.focus();
  };

  const onPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    const text = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!text) return;
    e.preventDefault();
    const arr = text.padEnd(6, "").split("").slice(0, 6);
    setDigits((prev) => arr.map((c, i) => c || prev[i] || ""));
    const nextIdx = Math.min(text.length, 5);
    inputsRef.current[nextIdx]?.focus();
    if (text.length === 6) void handleVerify(text);
  };

  if (status === "verified") {
    return (
      <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3">
        <div className="flex items-center gap-2 text-emerald-700">
          <CheckCircle2 className="h-5 w-5" />
          <span className="text-sm font-semibold">تم التحقق من البريد الإلكتروني بنجاح</span>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs text-emerald-700 hover:bg-emerald-100"
        >
          <RotateCcw className="h-3 w-3" /> تغيير البريد
        </button>
      </div>
    );
  }

  if (status === "idle") {
    return (
      <div className="mt-4">
        <button
          type="button"
          onClick={handleSend}
          disabled={disabled || !email}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-accent bg-white px-6 py-3 text-sm font-semibold text-accent shadow-sm transition hover:bg-accent hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Mail className="h-4 w-4" /> إرسال رمز التحقق
        </button>
        {error && <ErrorLine message={error} />}
      </div>
    );
  }

  return (
    <div className="mt-4 rounded-2xl border border-border/60 bg-muted/40 p-4">
      <div className="flex items-center gap-2 text-sm text-primary">
        <Mail className="h-4 w-4 text-accent" />
        <span>تم إرسال رمز التحقق إلى بريدك الإلكتروني</span>
      </div>
      <div className="mt-4 flex justify-center gap-2" dir="ltr">
        {digits.map((d, i) => (
          <input
            key={i}
            ref={(el) => { inputsRef.current[i] = el; }}
            value={d}
            onChange={(e) => setDigit(i, e.target.value)}
            onKeyDown={(e) => onKeyDown(i, e)}
            onPaste={onPaste}
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={1}
            disabled={status === "verifying" || status === "sending"}
            aria-label={`الرقم ${i + 1} من رمز التحقق`}
            className="h-12 w-11 rounded-xl border border-input bg-white text-center text-lg font-bold text-primary shadow-sm outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/20 disabled:opacity-60"
          />
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleSend}
          disabled={cooldown > 0 || status === "sending"}
          className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline disabled:cursor-not-allowed disabled:text-muted-foreground disabled:no-underline"
        >
          <RotateCcw className="h-3 w-3" />
          {cooldown > 0 ? `إعادة الإرسال بعد ${cooldown} ثانية` : "إعادة إرسال الرمز"}
        </button>
        <button
          type="button"
          onClick={() => void handleVerify()}
          disabled={digits.join("").length !== 6 || status === "verifying"}
          className="inline-flex items-center gap-2 rounded-full gradient-accent px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "verifying" ? (
            <><Loader2 className="h-3 w-3 animate-spin" /> جارٍ التحقق</>
          ) : (
            <><CheckCircle2 className="h-3 w-3" /> تحقق</>
          )}
        </button>
      </div>

      {error && <ErrorLine message={error} />}

      <button
        type="button"
        onClick={onReset}
        className="mt-3 block text-xs text-muted-foreground hover:text-primary hover:underline"
      >
        تغيير البريد الإلكتروني
      </button>
    </div>
  );
}

function ErrorLine({ message }: { message: string }) {
  return (
    <p role="alert" className="mt-3 flex items-center justify-center gap-1.5 text-xs font-medium text-highlight">
      <AlertCircle className="h-3.5 w-3.5" /> {message}
    </p>
  );
}
