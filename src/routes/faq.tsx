import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Section } from "../components/Section";

const TITLE = "الأسئلة الشائعة — منصة شكاوى المستهلك";
const DESC = "إجابات عن أكثر الأسئلة شيوعاً حول الخصوصية، الأمان، وعملية تقديم الشكوى.";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: "/faq" },
    ],
    links: [{ rel: "canonical", href: "/faq" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: GROUPS.flatMap((g) => g.items).map((it) => ({
          "@type": "Question",
          name: it.q,
          acceptedAnswer: { "@type": "Answer", text: it.a },
        })),
      }),
    }],
  }),
  component: FAQPage,
});

const GROUPS = [
  {
    title: "الخصوصية",
    items: [
      { q: "هل بياناتي آمنة؟", a: "نستخدم تشفيراً حديثاً لجميع البيانات ولا نشاركها مع أي طرف ثالث دون إذن." },
      { q: "من يطّلع على شكواي؟", a: "يطّلع عليها فريق المراجعة المختص فقط، بشكل سري ومحدود." },
    ],
  },
  {
    title: "عملية الشكوى",
    items: [
      { q: "كم يستغرق الرد على الشكوى؟", a: "خلال 48 ساعة عمل من استلام الشكوى المكتملة." },
      { q: "هل يمكنني تعديل شكواي بعد الإرسال؟", a: "نعم، عبر التواصل معنا بالبريد الإلكتروني." },
    ],
  },
  {
    title: "الأمان",
    items: [
      { q: "كيف تحمون المنصة من الرسائل المزعجة؟", a: "نستخدم Cloudflare Turnstile وحقول حماية متعددة." },
    ],
  },
  {
    title: "زمن الاستجابة",
    items: [
      { q: "ماذا لو لم يصلني رد؟", a: "يمكنك التواصل معنا مباشرة عبر البريد الإلكتروني وسنتابع طلبك." },
    ],
  },
  {
    title: "استقلالية المنصة",
    items: [
      { q: "هل أنتم جهة حكومية؟", a: "لا. هذه منصة مستقلة تماماً ولا تمثل أي وزارة أو جهة رسمية." },
      { q: "ما علاقتكم بالجهات الرسمية؟", a: "نُرشد المستخدم للجهة المختصة عند الحاجة، دون أي تمثيل رسمي." },
    ],
  },
];

function FAQPage() {
  return (
    <>
      <section className="pt-32 pb-10 gradient-hero">
        <div className="container-x max-w-3xl text-center">
          <h1 className="text-4xl font-extrabold text-primary md:text-5xl text-balance">
            الأسئلة الشائعة
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            كل ما تريد معرفته عن المنصة وطريقة عملها.
          </p>
        </div>
      </section>

      <Section>
        <div className="mx-auto max-w-3xl space-y-10">
          {GROUPS.map((g) => (
            <div key={g.title}>
              <h2 className="mb-4 text-lg font-bold text-primary">{g.title}</h2>
              <div className="divide-y divide-border/70 overflow-hidden rounded-3xl border border-border/70 bg-white">
                {g.items.map((it, i) => (
                  <FAQItem key={it.q} q={it.q} a={it.a} defaultOpen={i === 0} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}

function FAQItem({ q, a, defaultOpen }: { q: string; a: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-start transition hover:bg-muted/60"
        aria-expanded={open}
      >
        <span className="text-sm font-semibold text-primary md:text-base">{q}</span>
        <ChevronDown className={["h-5 w-5 shrink-0 text-accent transition-transform duration-300", open ? "rotate-180" : ""].join(" ")} />
      </button>
      <div className={["grid overflow-hidden px-6 transition-all duration-300", open ? "grid-rows-[1fr] pb-5 opacity-100" : "grid-rows-[0fr] opacity-0"].join(" ")}>
        <div className="min-h-0">
          <p className="text-sm leading-relaxed text-muted-foreground">{a}</p>
        </div>
      </div>
    </div>
  );
}
