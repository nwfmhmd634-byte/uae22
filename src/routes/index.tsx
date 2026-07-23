import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";import {
  ShieldCheck, Lock, Clock, Users, Sparkles, ChevronDown,
  MessageSquare, FileText, Search, CheckCircle2,
  ShoppingBag, Phone, Landmark, Car, UtensilsCrossed,
  Home as HomeIcon, HeartPulse, Plane, Cpu, MoreHorizontal,
  ArrowLeft, Bell, BarChart3, Globe2,
} from "lucide-react";
import { ComplaintForm } from "../components/ComplaintForm";
import { Section } from "../components/Section";
import { Hero } from "../components/Hero";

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
/* ---------- STATS ---------- */
function useCountUp(target: number, decimals: number, active: boolean, duration = 1400) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) return;
    let raf: number;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3); // ease-out cubic
      setValue(target * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration]);
  return decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();
}

function StatCounter({ stat }: { stat: (typeof STATS)[number] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const display = useCountUp(stat.target, stat.decimals, inView);
  return (
    <div ref={ref}>
      <p className="text-4xl font-extrabold tabular-nums md:text-5xl">
        {stat.prefix}
        {display}
        {stat.suffix}
      </p>
      <p className="mt-1 text-sm text-white/70">{stat.k}</p>
    </div>
  );
}

const STATS = [
  { target: 48, decimals: 0, prefix: "", suffix: " ساعة", k: "متوسط زمن المراجعة" },
  { target: 10, decimals: 0, prefix: "", suffix: "+", k: "فئات مغطاة" },
  { target: 7, decimals: 0, prefix: "", suffix: "", k: "إمارات مدعومة" },
  { target: 100, decimals: 0, prefix: "", suffix: "%", k: "التزام بالسرية" },
] as const;

function Stats() {
  return (
    <section className="py-20 md:py-24">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2rem] gradient-primary p-10 text-white shadow-elevated md:p-14">
          <div aria-hidden className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-accent/25 blur-3xl" />
          <div aria-hidden className="absolute -right-10 bottom-0 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
          <div className="relative grid gap-8 md:grid-cols-4">
            {STATS.map((s) => (
              <StatCounter key={s.k} stat={s} />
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
