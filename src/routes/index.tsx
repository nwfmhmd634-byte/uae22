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
/* ---------- TRUST INDICATORS ---------- */
export function TrustIndicators() {
  const items = [
    { 
      icon: Lock, 
      title: "تشفير كامل", 
      desc: "حماية بيانات وفق أعلى المعايير السيبرانية",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80"
    },
    { 
  icon: ShieldCheck, 
  title: "منصة مستقلة", 
  desc: "حياد تام ولا نمثّل أي جهة حكومية",
  image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80"
},
    { 
      icon: Clock, 
      title: "استجابة سريعة", 
      desc: "متابعة ومراجعة دقيقة خلال 48 ساعة",
      image: "https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&w=600&q=80"
    },
    { 
      icon: Users, 
      title: "خبرة موثوقة", 
      desc: "فريق متخصص ومحترف لخدمتك",
      image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=600&q=80"
    },
  ];

  return (
    <section className="relative py-14 overflow-hidden bg-[#0d0d0d]">
      {/* لمسة ضوئية خلفية */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-[80%] rounded-full bg-[#d4af37]/5 blur-3xl" />

      <div className="container-x relative z-10 mx-auto max-w-7xl px-4">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => {
            const Icon = it.icon;
            return (
              <div
                key={it.title}
                className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#d4af37]/50 hover:bg-white/10 hover:shadow-xl hover:shadow-[#d4af37]/10"
              >
                {/* خلفية الصورة المعالجة برقي */}
                <div className="absolute inset-0 z-0 overflow-hidden opacity-20 transition-opacity duration-300 group-hover:opacity-35">
                  <img
                    src={it.image}
                    alt={it.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 filter brightness-75 contrast-125"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#0d0a05] via-[#0d0a05]/80 to-transparent" />
                </div>

                {/* الأيقونة */}
                <div className="relative z-10 flex h-13 w-13 shrink-0 items-center justify-center rounded-xl border border-[#d4af37]/30 bg-[#121212]/90 text-[#d4af37] shadow-md transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#d4af37] group-hover:text-black">
                  <Icon className="h-6 w-6 stroke-[2]" />
                </div>

                {/* النصوص */}
                <div className="relative z-10 min-w-0">
                  <h3 className="text-sm font-bold text-white transition-colors duration-200 group-hover:text-[#d4af37]">
                    {it.title}
                  </h3>
                  <p className="mt-1 text-xs text-gray-400 leading-snug">
                    {it.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
/* ---------- WHY CHOOSE US ---------- */

function WhyChoose() {
  const items = [
    { 
      icon: ShieldCheck, 
      title: "استقلالية تامة", 
      desc: "منصة خاصة مستقلة عن أي جهة رسمية، تلتزم بالحياد والشفافية والتوجيه القانوني السليم.",
      badge: "حياد تام"
    },
    { 
      icon: Sparkles, 
      title: "تجربة استخدام حديثة", 
      desc: "واجهة عربية أنيقة تضمن لك متابعة شكواك وسير مجرياتها بسهولة وسرعة من أي جهاز.",
      badge: "سلسة وسريعة"
    },
    { 
      icon: Lock, 
      title: "خصوصية وأمان أولاً", 
      desc: "بياناتك مشفّرة بأعلى معايير الأمان السيبراني ولا تُشارك مع أي طرف دون موافقتك الصريحة.",
      badge: "تشفير كامل"
    },
  ];

  return (
    <Section
      eyebrow="لماذا نحن"
      title="منصة صُمّمت لخدمة المستهلك أولاً"
      description="نجمع بين البساطة، السرعة، والاحترافية لتمنحك تجربة تقديم شكوى سلسة وموثوقة."
    >
      <div className="grid gap-8 md:grid-cols-3">
        {items.map((it, i) => {
          const Icon = it.icon;
          return (
            <div
              key={it.title}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50/50 p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D4AF37]/50 hover:shadow-xl hover:shadow-[#D4AF37]/5"
            >
              {/* لمسة خلفية ضوئية عند التمرير */}
              <div className="absolute -left-12 -top-12 h-32 w-32 rounded-full bg-[#D4AF37]/10 blur-2xl transition-all duration-500 group-hover:bg-[#D4AF37]/20" />

              <div>
                {/* الرأس: الأيقونة والرقم */}
                <div className="flex items-center justify-between">
                  <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D4AF37]/10 text-[#D4AF37] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#D4AF37] group-hover:text-white group-hover:shadow-lg group-hover:shadow-[#D4AF37]/30">
                    <Icon className="h-7 w-7" />
                  </div>
                  
                  <span className="font-mono text-3xl font-extrabold text-slate-200 transition-colors duration-300 group-hover:text-[#D4AF37]/30">
                    0{i + 1}
                  </span>
                </div>

                {/* النص */}
                <div className="mt-8">
                  <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 transition-colors duration-300 group-hover:bg-[#D4AF37]/10 group-hover:text-[#8C7120]">
                    {it.badge}
                  </span>
                  
                  <h3 className="mt-3 text-xl font-bold text-slate-900 transition-colors duration-200 group-hover:text-[#D4AF37]">
                    {it.title}
                  </h3>
                  
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {it.desc}
                  </p>
                </div>
              </div>

              {/* أسفل البطاقة */}
              <div className="mt-8 flex items-center gap-2 border-t border-slate-100 pt-4 text-xs font-semibold text-slate-400 transition-colors group-hover:text-slate-700">
                <span>اكتشف المزيد</span>
                <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1 text-[#D4AF37]" />
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
/* ---------- HOW IT WORKS ---------- */
export function HowItWorks() {
  const steps = [
    { 
      icon: FileText, 
      title: "املأ نموذج الشكوى", 
      desc: "أدخل بياناتك وتفاصيل الشكوى بدقة في النموذج المخصص.",
      // صورة نموذج إلكتروني واستمارة تقديم واضحة
      image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=800&q=80"
    },
    { 
      icon: Search, 
      title: "مراجعة أولية", 
      desc: "يقوم فريقنا المختص بفحص وتقييم المعلومات المقدَّمة.",
      // صورة تدقيق ومراجعة مستندات
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80"
    },
    { 
      icon: MessageSquare, 
      title: "توجيه وإرشاد", 
      desc: "نُرشدك للجهة المختصة ونقدّم النصيحة القانونية والعملية.",
      // صورة استشارة وتواصل مباشر
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"
    },
    { 
      icon: CheckCircle2, 
      title: "متابعة وإغلاق", 
      desc: "نتابع معك خطوة بخطوة حتى يتم توثيق الشكوى ومعالجتها.",
      // صورة مصافحة وتأكيد النجاح وإغلاق الملف
      image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80"
    },
  ];
  return (
    <section className="relative py-20 bg-slate-950 overflow-hidden" id="how-it-works">
      {/* لمسة إضاءة خلفية دائرية */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-[80%] rounded-full bg-[#d4af37]/5 blur-3xl" />

      <div className="container-x relative z-10 mx-auto max-w-7xl px-4">
        
        {/* رأس القسم (Section Header) */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 px-4 py-1.5 text-xs font-bold text-[#d4af37] mb-3">
            آلية العمل
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
            أربع خطوات فقط لاستعادة حقك
          </h2>
          <p className="mt-3 text-sm md:text-base text-gray-400 leading-relaxed">
            رحلة بسيطة وواضحة نرافقك فيها من تقديم البلاغ وحتى التوثيق والمتابعة.
          </p>
        </div>

        {/* شبكة الخطوات المتصلة */}
        <div className="relative">
          {/* خط التوصيل بين الخطوات على الشاشات الكبيرة */}
          <div 
            aria-hidden="true" 
            className="hidden lg:block absolute top-1/2 left-12 right-12 h-0.5 -translate-y-8 bg-gradient-to-r from-[#d4af37]/10 via-[#d4af37]/40 to-[#d4af37]/10 z-0" 
          />

          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 relative z-10">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <li
                  key={s.title}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-[#d4af37]/50 hover:bg-white/[0.08] hover:shadow-2xl hover:shadow-[#d4af37]/10 min-h-[260px]"
                >
                  {/* خلفية الصورة المعالجة برقي */}
                  <div className="absolute inset-0 z-0 overflow-hidden opacity-15 transition-all duration-500 group-hover:opacity-30 group-hover:scale-105">
                    <img
                      src={s.image}
                      alt={s.title}
                      className="h-full w-full object-cover filter brightness-50 contrast-125"
                    />
                    {/* التدرج الداكن لضمان وضوح النص */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent" />
                  </div>

                  {/* شارة رقم الخطوة والأيقونة */}
                  <div className="relative z-10 flex items-center justify-between mb-6">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#d4af37]/30 bg-[#141414]/90 text-[#d4af37] shadow-lg backdrop-blur-md transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#d4af37] group-hover:text-black">
                      <Icon className="h-6 w-6 stroke-[2]" />
                    </div>
                    <span className="text-4xl font-black text-white/10 transition-colors duration-300 group-hover:text-[#d4af37]/30">
                      0{i + 1}
                    </span>
                  </div>

                  {/* تفاصيل الخطوة */}
                  <div className="relative z-10 mt-4">
                    <h3 className="text-lg font-bold text-white transition-colors duration-200 group-hover:text-[#d4af37]">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-xs md:text-sm text-gray-300 leading-relaxed font-medium">
                      {s.desc}
                    </p>
                  </div>

                  {/* شريط سفلي جمالي يتوهج عند الـ Hover */}
                  <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-10" />
                </li>
              );
            })}
          </ol>
        </div>

      </div>
    </section>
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
