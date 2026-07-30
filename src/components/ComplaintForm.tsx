import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { CheckCircle2, Loader2, ShieldCheck, AlertCircle } from "lucide-react";
import { collectTracking, installTracking } from "@/lib/tracking";
import { GOOGLE_SCRIPT_URL } from "@/lib/api";

const EMIRATES = [
  "أبوظبي",
  "دبي",
  "الشارقة",
  "عجمان",
  "أم القيوين",
  "رأس الخيمة",
  "الفجيرة",
] as const;

type Errors = Partial<Record<
  "fullName" | "phone" | "email" | "emirate" | "details" | "consent" | "captcha",
  string
>>;

const trim = (v: FormDataEntryValue | null) => (typeof v === "string" ? v.trim() : "");

function validate(values: {
  fullName: string; phone: string; email: string; emirate: string;
  details: string; consent: boolean;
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
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [detailsCount, setDetailsCount] = useState(0);
  const formStartedAt = useMemo(() => Date.now(), []);
  const submittedRef = useRef(false);

  const trackerRef = useRef<ReturnType<typeof installTracking> | null>(null);

  useEffect(() => {
    trackerRef.current = installTracking();
  }, []);

  const onBlurField = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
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

    if (trim(fd.get("website"))) return;

    const values = readValues(fd);
    const next = validate(values);

    setErrors(next);
    setSubmitError(null);

    if (Object.keys(next).length > 0) {
      const firstKey = Object.keys(next)[0];
      form.querySelector<HTMLElement>(`[name="${firstKey}"]`)?.focus();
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

      const res = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify({
          fullName: values.fullName,
          phone: values.phone,
          email: values.email,
          emirate: values.emirate,
          details: values.details,
          tracking,
        }),
      });

      const result = await res.json();

      if (!result.ok) {
        if (result.code === "RATE_LIMIT_EXCEEDED") {
          setSubmitError("عذراً! لقد تجاوزت حد التسجيل المسموح به (مرتان كل 24 ساعة). يرجى المحاولة لاحقاً.");
        } else {
          setSubmitError(result.message || "تعذّر إرسال الشكوى الآن. يرجى المحاولة مرة أخرى.");
        }
        return;
      }

      submittedRef.current = true;
      navigate({ to: "/thank-you" });
    } catch (err) {
      console.error(err);

      setSubmitError(
        err instanceof Error
          ? err.message
          : "تعذّر إرسال الشكوى الآن. يرجى المحاولة مرة أخرى."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase =
    "block w-full rounded-2xl border border-gray-200 bg-gray-50/70 px-4 py-3.5 text-sm text-gray-900 placeholder:text-gray-400 shadow-sm outline-none transition-all duration-300 focus:border-[#d4af37] focus:bg-white focus:ring-4 focus:ring-[#d4af37]/15 hover:border-gray-300";

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      id="complaint-form"
      className="relative overflow-hidden rounded-3xl bg-white p-8 md:p-12 shadow-2xl border border-gray-100/80 transition-all duration-300"
      aria-labelledby="complaint-form-title"
    >
      {/* لمسات إضاءة خلفية ناعمة وفاخرة */}
      <div aria-hidden className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-[#d4af37]/10 blur-3xl pointer-events-none" />
      <div aria-hidden className="absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-[#B80F17]/5 blur-3xl pointer-events-none" />

      {/* الهيدر */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-gray-100">
        <div>
          <h2 id="complaint-form-title" className="text-2xl font-black text-gray-900 md:text-3xl tracking-tight">
            سجّل شكواك خلال دقيقة
          </h2>
          <p className="mt-1 text-sm text-gray-500 font-medium">
            نضمن سرية بياناتك ونسهّل عليك خطوة الشكوى.
          </p>
        </div>
        <span className="shrink-0 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 px-4 py-1.5 text-xs font-bold text-[#b59326] shadow-sm">
          <ShieldCheck className="h-4 w-4 text-[#d4af37]" /> مشفّر بالكامل
        </span>
      </div>

      {/* شبكة الحقول */}
      <div className="relative z-10 mt-6 grid gap-5 md:grid-cols-2">
        <Field label="الاسم الكامل" name="fullName" error={errors.fullName}>
          <input
            id="fullName" name="fullName" type="text" autoComplete="name"
            maxLength={80} required onBlur={onBlurField}
            className={`${inputBase} ${errors.fullName ? "border-red-500 bg-red-50/40 focus:border-red-500 focus:ring-red-500/10" : ""}`}
            placeholder="الاسم الكامل"
            aria-invalid={!!errors.fullName}
          />
        </Field>

        <Field label="رقم الهاتف" name="phone" error={errors.phone}>
          <input
            id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel"
            maxLength={20} required onBlur={onBlurField} dir="ltr"
            className={`${inputBase} text-right ${errors.phone ? "border-red-500 bg-red-50/40 focus:border-red-500 focus:ring-red-500/10" : ""}`}
            placeholder="05XXXXXXXX"
            aria-invalid={!!errors.phone}
          />
        </Field>

        <Field label="البريد الإلكتروني" name="email" error={errors.email}>
          <input
            id="email" name="email" type="email" autoComplete="email"
            maxLength={120} required onBlur={onBlurField} dir="ltr"
            className={`${inputBase} text-right ${errors.email ? "border-red-500 bg-red-50/40 focus:border-red-500 focus:ring-red-500/10" : ""}`}
            placeholder="name@example.com"
            aria-invalid={!!errors.email}
          />
        </Field>

        <Field label="الإمارة" name="emirate" error={errors.emirate}>
          <select
            id="emirate" name="emirate" required onBlur={onBlurField}
            className={`${inputBase} cursor-pointer ${errors.emirate ? "border-red-500 bg-red-50/40 focus:border-red-500 focus:ring-red-500/10" : ""}`}
            aria-invalid={!!errors.emirate} defaultValue=""
          >
            <option value="" disabled>اختر الإمارة</option>
            {EMIRATES.map((em) => <option key={em} value={em}>{em}</option>)}
          </select>
        </Field>

        <Field label="تفاصيل الشكوى" name="details" error={errors.details} className="md:col-span-2">
          <textarea
            id="details" name="details" required rows={5} maxLength={2000}
            onBlur={onBlurField}
            onChange={(e) => setDetailsCount(e.target.value.length)}
            className={`${inputBase} resize-y min-h-[120px] ${errors.details ? "border-red-500 bg-red-50/40 focus:border-red-500 focus:ring-red-500/10" : ""}`}
            placeholder="اذكر تفاصيل الشكوى، الجهة المشتكى منها، التواريخ والمبالغ إن وجدت..."
            aria-invalid={!!errors.details}
          />
          <div className="mt-1 flex justify-end text-xs font-semibold text-gray-400">
            {detailsCount}/2000
          </div>
        </Field>
      </div>

      {/* Honeypot */}
      <input
        type="text" name="website" tabIndex={-1} autoComplete="off"
        className="hidden" aria-hidden="true"
      />

      {/* موافقة الخصوصية */}
      <div className="relative z-10 mt-4 rounded-2xl bg-gray-50/50 p-3.5 border border-gray-100">
        <label className="form-consent flex items-start gap-3 text-sm text-gray-600 cursor-pointer select-none">
          <input
            type="checkbox" name="consent" required
            className="mt-0.5 h-4 w-4 rounded border-gray-300 text-[#d4af37] focus:ring-[#d4af37]/30 accent-[#d4af37] transition-all"
            onBlur={onBlurField as unknown as React.FocusEventHandler<HTMLInputElement>}
          />
          <span className="leading-relaxed">
            أوافق على <a href="/privacy" className="font-bold text-gray-900 underline underline-offset-4 decoration-[#d4af37] hover:text-[#b59326] transition-colors">سياسة الخصوصية</a> وعلى معالجة بياناتي لغرض دراسة الشكوى فقط.
          </span>
        </label>
        {errors.consent && <FieldError message={errors.consent} />}
      </div>

      {/* رسالة الخطأ عند التعثر */}
      {submitError && (
        <div
          role="alert"
          className="relative z-10 mt-4 flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-700 shadow-sm"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
          <span>{submitError}</span>
        </div>
      )}

      {/* زر الإرسال بالتصميم الذهبي الفاخر المعتمد في الهيدر */}
      <div className="relative z-10 mt-6">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#d4af37] via-[#c5a028] to-[#b59326] px-6 py-4 text-sm font-extrabold text-black shadow-lg shadow-[#d4af37]/20 hover:shadow-xl hover:shadow-[#d4af37]/30 hover:brightness-105 active:scale-[0.99] transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitting ? (
            <><Loader2 className="h-5 w-5 animate-spin" /> جارٍ الإرسال...</>
          ) : (
            <><CheckCircle2 className="h-5 w-5 stroke-[2.5]" /> إرسال البلاغ</>
          )}
        </button>

        <p className="mt-3 text-center text-xs text-gray-400 font-medium">
          بالضغط على «إرسال البلاغ» تؤكد أن البيانات المقدَّمة صحيحة على حد علمك.
        </p>
      </div>
    </form>
  );

  function readValues(fd: FormData) {
    return {
      fullName: sanitize(trim(fd.get("fullName"))),
      phone: trim(fd.get("phone")),
      email: trim(fd.get("email")).toLowerCase(),
      emirate: trim(fd.get("emirate")),
      details: sanitize(trim(fd.get("details"))),
      consent: fd.get("consent") === "on",
    };
  }
}

function Field({
  label, name, error, className, children,
}: { label: string; name: string; error?: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={`form-field ${className ?? ""}`}>
      <label htmlFor={name} className="mb-2 block text-sm font-bold text-gray-800">
        {label}
      </label>
      {children}
      {error && <FieldError message={error} />}
    </div>
  );
}

function FieldError({ message }: { message: string }) {
  return (
    <p role="alert" className="field-error mt-1.5 flex items-center gap-1.5 text-xs font-bold text-red-600">
      <AlertCircle className="h-3.5 w-3.5 shrink-0" /> {message}
    </p>
  );
}