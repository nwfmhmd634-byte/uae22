import { createFileRoute } from "@tanstack/react-router";
import { FileText, Search, MessageSquare, CheckCircle2, Bell } from "lucide-react";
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
  { icon: FileText, t: "تعبئة النموذج", d: "أدخل بياناتك وتفاصيل الشكوى بشكل واضح وكامل." },
  { icon: Search, t: "المراجعة الأولية", d: "يقوم فريقنا بفحص المعلومات والتحقق من اكتمالها." },
  { icon: MessageSquare, t: "التوجيه والإرشاد", d: "نُرشدك للجهة المختصة المناسبة لطبيعة شكواك." },
  { icon: Bell, t: "التنبيهات", d: "تصلك تحديثات دورية عبر البريد الإلكتروني." },
  { icon: CheckCircle2, t: "التوثيق النهائي", d: "نتابع معك حتى يتم توثيق الشكوى بشكل مكتمل." },
];

function HowItWorksPage() {
  return (
    <>
      <section className="pt-32 pb-10 gradient-hero">
        <div className="container-x max-w-3xl text-center">
          <h1 className="text-4xl font-extrabold text-primary md:text-5xl text-balance">
            كيف تعمل المنصة
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            عملية منظمة من خمس خطوات، مصممة لتقديم شكواك بأقصى سهولة.
          </p>
        </div>
      </section>

      <Section>
        <ol className="relative mx-auto max-w-3xl">
          <div aria-hidden className="absolute right-6 top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-accent via-border to-transparent" />
          {STEPS.map((s, i) => (
            <li key={s.t} className="relative ps-20 pb-10 last:pb-0">
              <div className="absolute right-0 top-0 flex h-12 w-12 items-center justify-center rounded-2xl gradient-accent text-white shadow-glow">
                <s.icon className="h-5 w-5" />
              </div>
              <div className="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-border/70">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                    خطوة 0{i + 1}
                  </span>
                </div>
                <h3 className="mt-1 text-lg font-bold text-primary">{s.t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
