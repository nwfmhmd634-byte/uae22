import { createFileRoute } from "@tanstack/react-router";
import { FileText, Search, MessageSquare, CheckCircle2, Bell, ArrowLeft } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Section } from "../components/Section";

const TITLE = "كيف تعمل المنصة — منصة شكاوى المستهلك";
const DESC = "خطوات واضحة لتقديم شكواك وتتبعها عبر منصتنا المستقلة.";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: "/how-it-works" },
    ],
    links: [{ rel: "canonical", href: "/how-it-works" }],
  }),
  component: HowItWorksPage,
});

const STEPS = [
  {
    icon: FileText,
    t: "تعبئة النموذج",
    d: "أدخل بياناتك وتفاصيل الشكوى بشكل واضح وكامل.",
    tag: "دقيقتان تقريباً",
  },
  {
    icon: Search,
    t: "المراجعة الأولية",
    d: "يقوم فريقنا بفحص المعلومات والتحقق من اكتمالها.",
    tag: "خلال 24 ساعة",
  },
  {
    icon: MessageSquare,
    t: "التوجيه والإرشاد",
    d: "نُرشدك للجهة المختصة المناسبة لطبيعة شكواك.",
    tag: "توجيه مباشر",
  },
  {
    icon: Bell,
    t: "التنبيهات",
    d: "تصلك تحديثات دورية عبر البريد الإلكتروني أول بأول.",
    tag: "تحديث مستمر",
  },
  {
    icon: CheckCircle2,
    t: "التوثيق النهائي",
    d: "نتابع معك حتى يتم توثيق الشكوى بشكل مكتمل وموثّق.",
    tag: "إغلاق الملف",
  },
] as const;

type Step = (typeof STEPS)[number];

function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.75;
      const end = -(rect.height - vh * 0.25);
      const pct = ((start - rect.top) / (start - end)) * 100;
      setProgress(Math.min(100, Math.max(0, pct)));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return { ref, progress };
}

function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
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
      { threshold: 0.25, rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return { ref, inView };
}

function StepCard({ step, index }: { step: Step; index: number }) {
  const { ref, inView } = useInView<HTMLLIElement>();

  return (
    <li
      ref={ref}
      className={[
        "relative ps-16 pb-12 transition-all duration-700 ease-out last:pb-0 sm:ps-20",
        inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
      ].join(" ")}
      style={{ transitionDelay: inView ? `${index * 90}ms` : "0ms" }}
    >
      <div className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center rounded-full border-4 border-background bg-white shadow-soft ring-1 ring-border sm:h-14 sm:w-14">
        <div className="flex h-full w-full items-center justify-center rounded-full gradient-accent text-white">
          <step.icon className="h-4 w-4 sm:h-5 sm:w-5" />
        </div>
        <span className="absolute -bottom-1 -left-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground ring-2 ring-white sm:h-6 sm:w-6 sm:text-xs">
          {index + 1}
        </span>
      </div>

      <div className="rounded-2xl bg-white p-5 shadow-soft ring-1 ring-border/70 transition hover:shadow-elegant sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-bold text-primary">{step.t}</h3>
          <span className="rounded-full bg-secondary/15 px-3 py-1 text-[11px] font-semibold text-accent">
            {step.tag}
          </span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.d}</p>
      </div>
    </li>
  );
}

function HowItWorksPage() {
  const { ref: timelineRef, progress } = useScrollProgress<HTMLDivElement>();

  return (
    <>
      <section className="pt-32 pb-16 gradient-hero">
        <div className="container-x max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary">
            رحلة الشكوى من البداية للنهاية
          </span>
          <h1 className="mt-5 text-4xl font-extrabold text-primary md:text-5xl text-balance">
            كيف تعمل المنصة
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            خمس خطوات واضحة، من لحظة تقديم شكواك حتى توثيقها بشكل نهائي.
          </p>
        </div>
      </section>

      <Section>
        <div ref={timelineRef} className="relative mx-auto max-w-3xl">
          <div
            aria-hidden
            className="absolute right-[1.375rem] top-2 h-[calc(100%-1rem)] w-px overflow-hidden bg-border sm:right-[1.75rem]"
          >
            <div
              className="w-px bg-primary transition-[height] duration-150 ease-out"
              style={{ height: `${progress}%` }}
            />
          </div>

          <ol className="relative">
            {STEPS.map((s, i) => (
              <StepCard key={s.t} step={s} index={i} />
            ))}
          </ol>
        </div>

        <div className="mx-auto mt-14 max-w-3xl rounded-3xl gradient-accent p-8 text-center text-white shadow-elegant sm:p-10">
          <h2 className="text-2xl font-bold">جاهز تبدأ رحلة شكواك؟</h2>
          <p className="mt-2 text-sm text-white/80">
            تعبئة النموذج بتاخد أقل من دقيقتين، وفريقنا بياخد بالها من هون.
          </p>
          <a
            href="/#complaint-form"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-accent shadow-glow transition hover:brightness-95"
          >
            تقديم شكوى الآن
            <ArrowLeft className="h-4 w-4" />
          </a>
        </div>
      </Section>
    </>
  );
}