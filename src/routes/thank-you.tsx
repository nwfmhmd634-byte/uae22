import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Mail, Home } from "lucide-react";

const TITLE = "تم استلام شكواك — منصة شكاوى المستهلك";
const DESC = "شكراً لك، تم توثيق شكواك بنجاح.";

export const Route = createFileRoute("/thank-you")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "robots", content: "noindex, follow" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: "/thank-you" },
    ],
    links: [{ rel: "canonical", href: "/thank-you" }],
  }),
  component: ThankYouPage,
});

function ThankYouPage() {
  return (
    <section className="relative min-h-dvh overflow-hidden pt-28 pb-16 gradient-hero">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-24 h-72 w-72 rounded-full bg-accent/15 blur-3xl animate-float-slow" />
        <div className="absolute -right-10 top-40 h-72 w-72 rounded-full bg-primary/10 blur-3xl animate-float-slower" />
      </div>

      <div className="container-x relative flex flex-col items-center text-center">
        {/* تم تحديث الألوان داخل هذا المكون */}
        <SuccessIllustration className="h-56 w-56 md:h-64 md:w-64" />

        <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1.5 text-xs font-semibold text-primary shadow-soft ring-1 ring-border">
          {/* تم تغيير لون الأيقونة هنا أيضاً لتتناسب مع الأخضر */}
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" /> تم الاستلام بنجاح
        </div>

        <h1 className="mt-4 max-w-2xl text-4xl font-extrabold text-primary md:text-5xl text-balance">
          شكراً لك، وصلت شكواك إلينا بأمان.
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
          سيتم مراجعة شكواك من قِبل فريقنا المختص، وسنعاود التواصل معك عبر البريد
          الإلكتروني خلال 48 ساعة عمل.
        </p>

        <div className="mt-8 grid w-full max-w-2xl gap-4 sm:grid-cols-3">
          {[
            { n: "01", t: "المراجعة", d: "فحص المعلومات المقدمة" },
            { n: "02", t: "التقييم", d: "تصنيف الشكوى" },
            { n: "03", t: "الرد", d: "توجيه وإرشاد مناسب" },
          ].map((s) => (
            <div key={s.n} className="rounded-2xl bg-white p-5 text-start shadow-soft ring-1 ring-border/70">
              {/* تم تغيير لون الرقم ليصبح أخضر شفافاً بدلاً من لون الـ accent الأحمر */}
              <p className="text-2xl font-black text-emerald-500/70">{s.n}</p>
              <p className="mt-1 text-sm font-bold text-primary">{s.t}</p>
              <p className="text-xs text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full gradient-accent px-6 py-3 text-sm font-semibold text-white shadow-glow hover:brightness-110"
          >
            <Home className="h-4 w-4" /> العودة للرئيسية
          </Link>
          <a
            href="mailto:moetshakawi-uae@gmail.com"
            className="inline-flex items-center gap-2 rounded-full border border-input bg-white px-6 py-3 text-sm font-semibold text-primary hover:bg-muted"
          >
            <Mail className="h-4 w-4" /> راسلنا
          </a>
        </div>
      </div>
    </section>
  );
}

function SuccessIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 240" className={className} aria-hidden="true">
      <defs>
        {/* تم تغيير التدرج من الأحمر إلى الأخضر (Emerald) */}
        <linearGradient id="sg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#10b981" /> {/* emerald-500 */}
          <stop offset="1" stopColor="#059669" /> {/* emerald-600 */}
        </linearGradient>
      </defs>
      <circle cx="120" cy="120" r="110" fill="#fff" />
      <circle cx="120" cy="120" r="88" fill="url(#sg)" opacity="0.1" />
      <circle cx="120" cy="120" r="66" fill="url(#sg)" />
      <path d="M92 122l20 20 40-46" stroke="#fff" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}