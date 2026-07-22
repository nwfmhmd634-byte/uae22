import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ShieldCheck, Lock, Clock, Users, Sparkles, ChevronDown,
  MessageSquare, FileText, Search, CheckCircle2,
  ShoppingBag, Phone, Landmark, Car, UtensilsCrossed,
  Home as HomeIcon, HeartPulse, Plane, Cpu, MoreHorizontal,
  ArrowLeft, Bell, BarChart3, Globe2, BadgeCheck,
} from "lucide-react";
import { ComplaintForm } from "../components/ComplaintForm";
import { Section } from "../components/Section";

const PAGE_TITLE = "منصة شكاوى المستهلك — سجّل شكواك بسرية وسرعة";
const PAGE_DESC =
  "منصة إماراتية مستقلة توثّق شكاوى المستهلكين وتساعدك على إيصالها للجهة المختصة بشكل منظم وسريع.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESC },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESC },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <ComplaintFormSection />
      <TrustIndicators />
      <WhyChoose />
      <HowItWorks />
      <Categories />
      <Features />
      <Stats />
      <FAQ />
      <FinalCTA />
    </>
  );
}

/* ---------- HERO ---------- */
/* Standalone, professional hero — no embedded form. The right column is now
   a "live status" preview card that communicates process/credibility instead. */
function Hero() {
  const pipeline = [
    { icon: FileText, label: "استلام الشكوى", state: "done" as const },
    { icon: Search, label: "مراجعة وتوثيق", state: "active" as const },
    { icon: CheckCircle2, label: "حل وإغلاق", state: "pending" as const },
  ];

  return (
    <section className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28 gradient-hero">
      {/* floating shapes */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-16 top-24 h-64 w-64 rounded-full bg-accent/10 blur-3xl animate-float-slow" />
        <div className="absolute -right-10 top-40 h-72 w-72 rounded-full bg-primary/10 blur-3xl animate-float-slower" />
        <div className="absolute left-1/2 bottom-0 h-40 w-[80%] -translate-x-1/2 rounded-full bg-secondary/10 blur-3xl" />
      </div>

      <div className="container-x relative grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        {/* Text column */}
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1.5 text-xs font-medium text-primary shadow-soft ring-1 ring-border">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/60 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            منصة مستقلة — غير حكومية
          </div>

          <h1 className="mt-5 text-4xl font-extrabold leading-tight text-primary md:text-5xl lg:text-6xl text-balance">
            صوتك يستحق أن يُسمع.
            <br />
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-l from-accent to-highlight bg-clip-text text-transparent">
                سجّل شكواك بثقة.
              </span>
              <span className="absolute inset-x-0 bottom-1 -z-0 h-3 bg-accent/15" />
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            منصة إماراتية مستقلة تساعدك على توثيق شكاواك بطريقة منظّمة وسريعة،
            مع الحفاظ التام على سرية بياناتك.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#complaint-form"
              className="inline-flex items-center gap-2 rounded-full gradient-accent px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:brightness-110"
            >
              ابدأ الشكوى الآن
              <ArrowLeft className="h-4 w-4" />
            </a>
            <Link
              to="/how-it-works"
              className="inline-flex items-center gap-2 rounded-full border border-input bg-white px-6 py-3 text-sm font-semibold text-primary hover:bg-muted"
            >
              كيف تعمل المنصة؟
            </Link>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-border/70 pt-6 text-start">
            {[
              { k: "سرية تامة", v: "بياناتك محمية" },
              { k: "استجابة سريعة", v: "خلال 48 ساعة" },
              { k: "7 إمارات", v: "تغطية كاملة" },
            ].map((it) => (
              <div key={it.k}>
                <dt className="text-sm font-semibold text-primary">{it.k}</dt>
                <dd className="text-xs text-muted-foreground">{it.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Visual column — process/status preview card instead of the form */}
        <div className="relative lg:pr-4">
          <div
            aria-hidden
            className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-accent/10 via-transparent to-primary/10 blur-2xl"
          />

          <div className="relative overflow-hidden rounded-3xl bg-white p-7 shadow-elevated ring-1 ring-border/70 md:p-8">
            {/* Card header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl gradient-primary text-white">
                  <BadgeCheck className="h-4.5 w-4.5" />
                </span>
                <div className="leading-tight">
                  <p className="text-sm font-bold text-primary">متابعة لحظية</p>
                  <p className="text-xs text-muted-foreground">شكوى رقم CX-2026-0412</p>
                </div>
              </div>
              <span className="rounded-full bg-accent/10 px-3 py-1 text-[11px] font-bold text-accent">
                قيد المراجعة
              </span>
            </div>

            {/* Pipeline */}
            <ol className="relative mt-7 space-y-5">
              <div
                aria-hidden
                className="absolute right-[19px] top-2 h-[calc(100%-1rem)] w-px bg-border"
              />
              {pipeline.map((step) => (
                <li key={step.label} className="relative flex items-center gap-4">
                  <span
                    className={[
                      "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ring-4 ring-white",
                      step.state === "done" && "bg-primary text-white",
                      step.state === "active" && "gradient-accent text-white",
                      step.state === "pending" && "bg-muted text-muted-foreground",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    <step.icon className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <p
                      className={[
                        "text-sm font-bold",
                        step.state === "pending" ? "text-muted-foreground" : "text-primary",
                      ].join(" ")}
                    >
                      {step.label}
                    </p>
                    {step.state === "active" && (
                      <p className="text-xs text-accent">جارٍ العمل عليها الآن</p>
                    )}
                  </div>
                </li>
              ))}
            </ol>

            {/* Footer stat row */}
            <div className="mt-7 grid grid-cols-2 gap-3 border-t border-border/70 pt-5">
              <div>
                <p className="text-lg font-black text-primary">36 ساعة</p>
                <p className="text-xs text-muted-foreground">متوسط أول رد</p>
              </div>
              <div>
                <p className="text-lg font-black text-primary">92%</p>
                <p className="text-xs text-muted-foreground">نسبة المعالجة</p>
              </div>
            </div>
          </div>

          {/* Floating badge */}
          <div className="absolute -bottom-5 -right-5 hidden items-center gap-2.5 rounded-2xl bg-white px-4 py-3 shadow-soft ring-1 ring-border/70 sm:flex">
            <ShieldCheck className="h-4 w-4 text-accent" />
            <span className="text-xs font-bold text-primary">بياناتك مشفّرة بالكامل</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- COMPLAINT FORM (own section) ---------- */
function ComplaintFormSection() {
  return (
    <section id="complaint-form-section" className="relative bg-white py-16 md:py-24">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-1.5 text-xs font-bold text-accent">
            سجّل شكواك
          </span>
          <h2 className="mt-4 text-2xl font-extrabold text-primary md:text-3xl text-balance">
            الأمر لا يستغرق أكثر من دقيقة
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">
            املأ النموذج بالتفاصيل الأساسية، وسنتولى الباقي.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-xl">
          <ComplaintForm />
        </div>
      </div>
    </section>
  );
}

/* ---------- TRUST ---------- */
function TrustIndicators() {
  const items = [
    { icon: Lock, title: "تشفير كامل", desc: "حماية بيانات وفق أفضل المعايير" },
    { icon: ShieldCheck, title: "منصة مستقلة", desc: "لا نمثّل أي جهة حكومية" },
    { icon: Clock, title: "استجابة سريعة", desc: "متابعة خلال 48 ساعة" },
    { icon: Users, title: "خبرة موثوقة", desc: "فريق مختص بمراجعة الشكاوى" },
  ];
  return (
    <section className="border-y border-border/60 bg-white/60 py-10 backdrop-blur">
      <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it) => (
          <div key={it.title} className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/5 text-primary ring-1 ring-primary/10">
              <it.icon className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-primary">{it.title}</p>
              <p className="text-xs text-muted-foreground">{it.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- WHY CHOOSE ---------- */
function WhyChoose() {
  const items = [
    { icon: ShieldCheck, title: "استقلالية تامة", desc: "منصة خاصة مستقلة عن أي جهة رسمية، تلتزم بالحياد والشفافية." },
    { icon: Sparkles, title: "تجربة استخدام حديثة", desc: "واجهة عربية أنيقة تعمل بسلاسة على جميع الأجهزة." },
    { icon: Lock, title: "خصوصية أولاً", desc: "بياناتك مشفّرة ولا تُشارك مع أطراف ثالثة دون إذنك." },
  ];
  return (
    <Section
      eyebrow="لماذا نحن"
      title="منصة صُمّمت لخدمة المستهلك أولاً"
      description="نجمع بين البساطة، السرعة، والاحترافية لتمنحك تجربة تقديم شكوى سلسة."
    >
      <div className="grid gap-6 md:grid-cols-3">
        {items.map((it, i) => (
          <div
            key={it.title}
            className="group relative overflow-hidden rounded-3xl bg-white p-8 shadow-soft ring-1 ring-border/70 transition hover:-translate-y-1 hover:shadow-elevated"
          >
            <div className="absolute inset-x-0 top-0 h-1 gradient-accent opacity-0 transition group-hover:opacity-100" />
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-accent">
              <it.icon className="h-5 w-5" />
            </div>
            <h3 className="mt-5 text-lg font-bold text-primary">{it.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{it.desc}</p>
            <span className="mt-6 inline-block text-4xl font-black text-muted-foreground/15">
              0{i + 1}
            </span>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------- HOW IT WORKS ---------- */
function HowItWorks() {
  const steps = [
    { icon: FileText, title: "املأ نموذج الشكوى", desc: "أدخل بياناتك وتفاصيل الشكوى بدقة." },
    { icon: Search, title: "مراجعة أولية", desc: "يقوم فريقنا بفحص المعلومات المقدَّمة." },
    { icon: MessageSquare, title: "توجيه وإرشاد", desc: "نُرشدك للجهة المختصة أو نقدّم النصيحة اللازمة." },
    { icon: CheckCircle2, title: "متابعة", desc: "نتابع معك حتى يتم توثيق الشكوى بشكل صحيح." },
  ];
  return (
    <Section
      className="bg-white"
      eyebrow="آلية العمل"
      title="أربع خطوات فقط"
      description="عملية بسيطة وواضحة من البداية حتى المتابعة."
    >
      <div className="relative">
        <div aria-hidden className="absolute right-6 top-6 hidden h-[calc(100%-3rem)] w-px bg-gradient-to-b from-accent/40 via-border to-transparent md:right-1/2 md:hidden" />
        <ol className="grid gap-6 md:grid-cols-4">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="relative rounded-3xl border border-border/70 bg-surface-elevated p-6 shadow-soft"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white">
                  <s.icon className="h-5 w-5" />
                </div>
                <span className="text-3xl font-black text-primary/10">0{i + 1}</span>
              </div>
              <h3 className="mt-4 text-base font-bold text-primary">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

/* ---------- CATEGORIES ---------- */
function Categories() {
  const cats = [
    { icon: ShoppingBag, name: "تجارة إلكترونية" },
    { icon: Phone, name: "الاتصالات" },
    { icon: Landmark, name: "خدمات مصرفية" },
    { icon: Car, name: "قطاع السيارات" },
    { icon: UtensilsCrossed, name: "المطاعم والأغذية" },
    { icon: HomeIcon, name: "العقارات" },
    { icon: HeartPulse, name: "الخدمات الصحية" },
    { icon: Plane, name: "السفر والسياحة" },
    { icon: Cpu, name: "الأجهزة الإلكترونية" },
    { icon: MoreHorizontal, name: "أخرى" },
  ];
  return (
    <Section
      eyebrow="فئات الشكاوى"
      title="نغطي أهم القطاعات في الإمارات"
      description="اختر الفئة الأنسب لشكواك من خلال النموذج."
    >
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
        {cats.map((c) => (
          <div
            key={c.name}
            className="group flex flex-col items-center justify-center gap-3 rounded-2xl bg-white p-5 text-center shadow-soft ring-1 ring-border/60 transition hover:-translate-y-0.5 hover:ring-accent/50"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-muted text-primary transition group-hover:bg-accent group-hover:text-white">
              <c.icon className="h-5 w-5" />
            </div>
            <span className="text-sm font-medium text-primary">{c.name}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------- FEATURES ---------- */
function Features() {
  const items = [
    { icon: Bell, title: "تنبيهات فورية", desc: "تصلك تحديثات حالة الشكوى عبر البريد الإلكتروني." },
    { icon: BarChart3, title: "تنظيم واضح", desc: "تصنيف الشكاوى حسب الفئة والإمارة لتسهيل المتابعة." },
    { icon: Globe2, title: "واجهة عربية أصيلة", desc: "دعم كامل للغة العربية واتجاه RTL." },
    { icon: Lock, title: "أمان متعدد الطبقات", desc: "حماية ضد الرسائل المزعجة والإرسال المكرر." },
  ];
  return (
    <Section
      className="bg-white"
      eyebrow="مميزات المنصة"
      title="أدوات مبنية بعناية لخدمتك"
    >
      <div className="grid gap-8 md:grid-cols-2">
        {items.map((it) => (
          <div
            key={it.title}
            className="flex items-start gap-5 rounded-3xl border border-border/70 bg-surface-elevated p-6"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl gradient-primary text-white">
              <it.icon className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-base font-bold text-primary">{it.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{it.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------- STATS ---------- */
function Stats() {
  const stats = [
    { v: "48 ساعة", k: "متوسط زمن المراجعة" },
    { v: "10+", k: "فئات مغطاة" },
    { v: "7", k: "إمارات مدعومة" },
    { v: "100%", k: "التزام بالسرية" },
  ];
  return (
    <section className="py-20 md:py-24">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2rem] gradient-primary p-10 text-white shadow-elevated md:p-14">
          <div aria-hidden className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-accent/25 blur-3xl" />
          <div aria-hidden className="absolute -right-10 bottom-0 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
          <div className="relative grid gap-8 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.k}>
                <p className="text-4xl font-extrabold md:text-5xl">{s.v}</p>
                <p className="mt-1 text-sm text-white/70">{s.k}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
const FAQS = [
  { q: "هل هذه منصة حكومية؟", a: "لا. هذه منصة مستقلة تماماً ولا تمثل أي وزارة أو جهة رسمية في دولة الإمارات." },
  { q: "كيف تحمون بياناتي الشخصية؟", a: "نستخدم تشفيراً حديثاً لجميع البيانات، ولا نشاركها مع أي طرف ثالث دون إذن مسبق منك." },
  { q: "كم يستغرق الرد على شكواي؟", a: "نلتزم بالرد خلال 48 ساعة عمل من استلام الشكوى المكتملة." },
  { q: "هل يمكنني تعديل شكواي بعد إرسالها؟", a: "يمكنك التواصل معنا عبر البريد الإلكتروني لتحديث أي معلومة." },
  { q: "هل الخدمة مجانية؟", a: "نعم، جميع خدمات تقديم وتوثيق الشكاوى على المنصة مجانية بالكامل." },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section
      className="bg-white"
      eyebrow="الأسئلة الشائعة"
      title="أهم ما يسأل عنه المستخدمون"
    >
      <div className="mx-auto max-w-3xl divide-y divide-border/70 overflow-hidden rounded-3xl border border-border/70 bg-surface-elevated">
        {FAQS.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q}>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-start transition hover:bg-muted/60"
                aria-expanded={isOpen}
              >
                <span className="text-sm font-semibold text-primary md:text-base">{f.q}</span>
                <ChevronDown
                  className={[
                    "h-5 w-5 shrink-0 text-accent transition-transform duration-300",
                    isOpen ? "rotate-180" : "",
                  ].join(" ")}
                />
              </button>
              <div
                className={[
                  "grid overflow-hidden px-6 transition-all duration-300",
                  isOpen ? "grid-rows-[1fr] pb-5 opacity-100" : "grid-rows-[0fr] opacity-0",
                ].join(" ")}
              >
                <div className="min-h-0">
                  <p className="text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

/* ---------- FINAL CTA ---------- */
function FinalCTA() {
  return (
    <section className="pb-24">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2rem] bg-white p-10 shadow-elevated ring-1 ring-border/70 md:p-14">
          <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
          <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold text-primary md:text-3xl text-balance">
                جاهز لتوثيق شكواك؟ ابدأ الآن، الأمر لا يستغرق سوى دقيقة.
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                استقلالية، خصوصية، وسرعة — كل ذلك في مكان واحد.
              </p>
            </div>
            <a
              href="#complaint-form"
              className="inline-flex items-center gap-2 rounded-full gradient-accent px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:brightness-110"
            >
              تقديم شكوى الآن
              <ArrowLeft className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
