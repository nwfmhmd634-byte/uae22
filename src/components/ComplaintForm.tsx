import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2, ShieldCheck, AlertCircle, Lock } from "lucide-react";
import { collectTracking, installTracking } from "@/lib/tracking";
import { submitComplaint } from "@/lib/complaint.functions";
import { OtpVerification } from "./OtpVerification";

const EMIRATES = [
  "أبوظبي",
  "دبي",
  "الشارقة",
  "عجمان",
  "أم القيوين",
  "رأس الخيمة",
  "الفجيرة",
] as const;

const CATEGORIES = [
  "تجارة إلكترونية",
  "خدمات الاتصالات",
  "خدمات مصرفية ومالية",
  "قطاع السيارات",
  "المطاعم والأغذية",
  "العقارات والإيجارات",
  "الخدمات الصحية",
  "السفر والسياحة",
  "الأجهزة الإلكترونية",
  "أخرى",
] as const;

type Errors = Partial<Record<
  "fullName" | "phone" | "email" | "emirate" | "category" | "details" | "consent" | "captcha",
  string
>>;

const trim = (v: FormDataEntryValue | null) => (typeof v === "string" ? v.trim() : "");

function validate(values: {
  fullName: string; phone: string; email: string; emirate: string;
  category: string; details: string; consent: boolean;
}): Errors {
  const e: Errors = {};
  if (!values.fullName) e.fullName = "الرجاء إدخال الاسم الكامل";
  else if (values.fullName.length < 3) e.fullName = "الاسم قصير جداً";
  else if (values.fullName.length > 80) e.fullName = "الاسم طويل جداً";

  const phone = values.phone.replace(/\s|-/g, "");
  const uaePhone = /^(?:\+?971|0)?5[0-9]{8}$/;
  if (!phone) e.phone = "الرجاء إدخال رقم الهاتف";
  else if (!uaePhone.test(phone)) e.phone = "رقم هاتف إماراتي غير صحيح (مثال: 05XXXXXXXX)";

  const email = values.email.toLowerCase();
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!email) e.email = "الرجاء إدخال البريد الإلكتروني";
  else if (!emailRe.test(email)) e.email = "بريد إلكتروني غير صحيح";
  else if (email.length > 120) e.email = "البريد الإلكتروني طويل جداً";

  if (!values.emirate) e.emirate = "الرجاء اختيار الإمارة";
  if (!values.category) e.category = "الرجاء اختيار فئة الشكوى";

  if (!values.details) e.details = "الرجاء كتابة تفاصيل الشكوى";
  else if (values.details.length < 30) e.details = "التفاصيل قصيرة جداً (30 حرفاً على الأقل)";
  else if (values.details.length > 2000) e.details = "التفاصيل تتجاوز الحد المسموح";

  if (!values.consent) e.consent = "يجب الموافقة على سياسة الخصوصية";
  return e;
}

function sanitize(v: string) {
  return v.replace(/[<>]/g, "").slice(0, 2500);
}

export function ComplaintForm() {
  const navigate = useNavigate();
  const submit = useServerFn(submitComplaint);
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [detailsCount, setDetailsCount] = useState(0);
  const [verifiedEmail, setVerifiedEmail] = useState<string | null>(null);
  const [emailValue, setEmailValue] = useState("");
  const formStartedAt = useMemo(() => Date.now(), []);
  const submittedRef = useRef(false);
  const emailVerified = !!verifiedEmail && verifiedEmail === emailValue.trim().toLowerCase();
  const canRequestOtp =
    !errors.email && emailValue.trim().length > 0 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailValue.trim());

  const trackerRef = useRef<ReturnType<typeof installTracking> | null>(null);

  useEffect(() => {
    trackerRef.current = installTracking();
  }, []);

  const onBlurField = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    // Only validate an individual field on blur — never touch other fields
    // or move focus, otherwise typing/tabbing gets hijacked.
    const name = e.target.name as keyof Errors;
    if (!formRef.current) return;
    const fd = new FormData(formRef.current);
    const values = readValues(fd);
    const next = validate(values);
    setErrors((prev) => ({ ...prev, [name]: next[name] }));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting || submittedRef.current) return;
    const form = e.currentTarget;
    const fd = new FormData(form);

    // Honeypot: bots often fill hidden fields
    if (trim(fd.get("website"))) return;

    const values = readValues(fd);
    const next = validate(values);
    setErrors(next);
    setSubmitError(null);
    
    if (Object.keys(next).length > 0) {
      const firstKey = Object.keys(next)[0];
      const el = form.querySelector<HTMLElement>(`[name="${firstKey}"]`);
      el?.focus();
      return;
    }

    if (!emailVerified) {
      setSubmitError("يرجى التحقق من البريد الإلكتروني قبل إرسال البلاغ");
      return;
    }

    setSubmitting(true);
    try {
      const tracker = trackerRef.current;
      const tracking = await collectTracking({
        formStartedAt,
        interactionCount: tracker?.getInteractionCount() ?? 0,
        pasteCount: tracker?.getPasteCount() ?? 0,
      });
      await submit({
        data: {
          fullName: values.fullName,
          phone: values.phone,
          email: values.email,
          emirate: values.emirate,
          category: values.category,
          details: values.details,
          tracking,
        },
      });
      submittedRef.current = true;
      navigate({ to: "/thank-you" });
    } catch (err) {
      console.error("Complaint submission failed", err);
      setSubmitError("تعذّر إرسال الشكوى الآن. يرجى المحاولة مرة أخرى.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase =
    "block w-full rounded-xl border border-input bg-white px-4 py-3 text-sm text-primary placeholder:text-muted-foreground/70 shadow-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10";

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      id="complaint-form"
      className="rounded-3xl bg-white p-6 shadow-elevated ring-1 ring-border/60 md:p-8"
      aria-labelledby="complaint-form-title"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 id="complaint-form-title" className="text-xl font-bold text-primary md:text-2xl">
            سجّل شكواك خلال دقيقة
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            نضمن سرية بياناتك ونسهّل عليك خطوة الشكوى.
          </p>
        </div>
        <span className="hidden shrink-0 items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-xs font-medium text-primary sm:inline-flex">
          <ShieldCheck className="h-3.5 w-3.5 text-accent" /> مشفّر
        </span>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Field label="الاسم الكامل" name="fullName" error={errors.fullName}>
          <input
            id="fullName" name="fullName" type="text" autoComplete="name"
            maxLength={80} required onBlur={onBlurField}
            className={inputBase} placeholder="الاسم الكامل"
            aria-invalid={!!errors.fullName}
          />
        </Field>

        <Field label="رقم الهاتف" name="phone" error={errors.phone}>
          <input
            id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel"
            maxLength={20} required onBlur={onBlurField} dir="ltr"
            className={inputBase} placeholder="05XXXXXXXX"
            aria-invalid={!!errors.phone}
          />
        </Field>

        <Field label="البريد الإلكتروني" name="email" error={errors.email}>
          <div className="relative">
            <input
              id="email" name="email" type="email" autoComplete="email"
              maxLength={120} required onBlur={onBlurField} dir="ltr"
              value={emailValue}
              onChange={(e) => setEmailValue(e.target.value)}
              readOnly={emailVerified}
              className={inputBase + (emailVerified ? " bg-emerald-50/50 pr-10" : "")}
              placeholder="name@example.com"
              aria-invalid={!!errors.email}
            />
            {emailVerified && (
              <Lock className="pointer-events-none absolute inset-y-0 left-3 my-auto h-4 w-4 text-emerald-600" />
            )}
          </div>
        </Field>

        <Field label="الإمارة" name="emirate" error={errors.emirate}>
          <select
            id="emirate" name="emirate" required onBlur={onBlurField}
            className={inputBase} aria-invalid={!!errors.emirate} defaultValue=""
          >
            <option value="" disabled>اختر الإمارة</option>
            {EMIRATES.map((em) => <option key={em} value={em}>{em}</option>)}
          </select>
        </Field>

        <Field label="فئة الشكوى" name="category" error={errors.category} className="md:col-span-2">
          <select
            id="category" name="category" required onBlur={onBlurField}
            className={inputBase} aria-invalid={!!errors.category} defaultValue=""
          >
            <option value="" disabled>اختر فئة الشكوى</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </Field>

        <Field label="تفاصيل الشكوى" name="details" error={errors.details} className="md:col-span-2">
          <textarea
            id="details" name="details" required rows={5} maxLength={2000}
            onBlur={onBlurField}
            onChange={(e) => setDetailsCount(e.target.value.length)}
            className={inputBase + " resize-y"}
            placeholder="اذكر تفاصيل الشكوى، الجهة المشتكى منها، التواريخ والمبالغ إن وجدت..."
            aria-invalid={!!errors.details}
          />
          <div className="mt-1 flex justify-end text-xs text-muted-foreground">
            {detailsCount}/2000
          </div>
        </Field>
      </div>

      {/* Honeypot */}
      <input
        type="text" name="website" tabIndex={-1} autoComplete="off"
        className="hidden" aria-hidden="true"
      />



      <label className="mt-4 flex items-start gap-3 text-sm text-primary/90">
        <input
          type="checkbox" name="consent" required
          className="mt-1 h-4 w-4 rounded border-input text-accent focus:ring-accent/40"
          onBlur={onBlurField as unknown as React.FocusEventHandler<HTMLInputElement>}
        />
        <span>
          أوافق على <a href="/privacy" className="text-accent hover:underline">سياسة الخصوصية</a> وعلى معالجة بياناتي لغرض دراسة الشكوى فقط.
        </span>
      </label>
      {errors.consent && <FieldError message={errors.consent} />}

      <OtpVerification
        email={emailValue.trim().toLowerCase()}
        disabled={!canRequestOtp}
        verified={emailVerified}
        onVerified={() => setVerifiedEmail(emailValue.trim().toLowerCase())}
        onReset={() => setVerifiedEmail(null)}
      />

      {submitError && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2 rounded-xl border border-highlight/30 bg-highlight/10 px-4 py-3 text-sm text-highlight"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{submitError}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting || !emailVerified}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full gradient-accent px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {submitting ? (
          <><Loader2 className="h-4 w-4 animate-spin" /> جارٍ الإرسال...</>
        ) : emailVerified ? (
          <><CheckCircle2 className="h-4 w-4" /> إرسال البلاغ</>
        ) : (
          <><Lock className="h-4 w-4" /> يرجى التحقق من البريد أولاً</>
        )}
      </button>

      <p className="mt-3 text-center text-xs text-muted-foreground">
        بالضغط على «إرسال» تؤكد أن البيانات المقدَّمة صحيحة على حد علمك.
      </p>
    </form>
  );

  function readValues(fd: FormData) {
    return {
      fullName: sanitize(trim(fd.get("fullName"))),
      phone: trim(fd.get("phone")),
      email: trim(fd.get("email")).toLowerCase(),
      emirate: trim(fd.get("emirate")),
      category: trim(fd.get("category")),
      details: sanitize(trim(fd.get("details"))),
      consent: fd.get("consent") === "on",
    };
  }
}

function Field({
  label, name, error, className, children,
}: { label: string; name: string; error?: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-primary">
        {label}
      </label>
      {children}
      {error && <FieldError message={error} />}
    </div>
  );
}

function FieldError({ message }: { message: string }) {
  return (
    <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-highlight">
      <AlertCircle className="h-3.5 w-3.5" /> {message}
    </p>
  );
}
