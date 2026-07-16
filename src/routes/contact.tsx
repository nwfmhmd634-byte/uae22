import { createFileRoute, Link } from "@tanstack/react-router";
import { Mail, Clock, Timer, HelpCircle, MessageCircle } from "lucide-react";
import { Section } from "../components/Section";

const TITLE = "تواصل معنا — منصة شكاوى المستهلك";
const DESC = "طرق التواصل الرسمية مع منصتنا المستقلة عبر البريد الإلكتروني.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <section className="pt-32 pb-10 gradient-hero">
        <div className="container-x max-w-3xl text-center">
          <h1 className="text-4xl font-extrabold text-primary md:text-5xl text-balance">
            تواصل معنا
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            نحن هنا للاستماع إليك — راسلنا عبر البريد الإلكتروني وسنعاود التواصل خلال 48 ساعة.
          </p>
        </div>
      </section>

      <Section>
        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div className="grid gap-4 sm:grid-cols-2">
            <ContactCard
              icon={Mail}
              title="البريد الإلكتروني"
              value="moetshakawi-uae@gmail.com"
              href="mailto:moetshakawi-uae@gmail.com"
              accent
            />
            <ContactCard
              icon={Clock}
              title="ساعات العمل"
              value="الأحد – الخميس"
              sub="9:00 صباحاً – 5:00 مساءً"
            />
            <ContactCard
              icon={Timer}
              title="زمن الاستجابة"
              value="خلال 48 ساعة عمل"
              sub="من استلام رسالتك"
            />
            <ContactCard
              icon={MessageCircle}
              title="نوع الاستفسارات"
              value="شكاوى، ملاحظات، اقتراحات"
            />
          </div>

          <div className="relative overflow-hidden rounded-[2rem] gradient-primary p-8 text-white shadow-elevated md:p-10">
            <div aria-hidden className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-accent/30 blur-3xl" />
            <IllustrationMail className="relative mx-auto h-40 w-40" />
            <h2 className="relative mt-6 text-center text-2xl font-bold">
              نحن نقرأ كل رسالة
            </h2>
            <p className="relative mt-2 text-center text-sm text-white/80">
              رأيك يساعدنا على تطوير خدماتنا باستمرار.
            </p>
            <div className="relative mt-6 flex justify-center">
              <a
                href="mailto:moetshakawi-uae@gmail.com"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-primary shadow-soft hover:bg-white/90"
              >
                <Mail className="h-4 w-4" /> راسلنا الآن
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-3xl border border-border/70 bg-white p-6 text-center shadow-soft md:flex-row md:text-start">
          <div className="flex items-center gap-3">
            <HelpCircle className="h-5 w-5 text-accent" />
            <p className="text-sm text-primary">
              قد تجد إجابة سؤالك مباشرة في قسم الأسئلة الشائعة.
            </p>
          </div>
          <Link
            to="/faq"
            className="inline-flex items-center rounded-full border border-input px-4 py-2 text-sm font-semibold text-primary hover:bg-muted"
          >
            عرض الأسئلة الشائعة
          </Link>
        </div>
      </Section>
    </>
  );
}

function ContactCard({
  icon: Icon, title, value, sub, href, accent,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string; value: string; sub?: string; href?: string; accent?: boolean;
}) {
  const inner = (
    <>
      <div className={["flex h-11 w-11 items-center justify-center rounded-2xl", accent ? "gradient-accent text-white" : "bg-primary/5 text-primary"].join(" ")}>
        <Icon className="h-5 w-5" />
      </div>
      <div className="mt-4">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{title}</p>
        <p className="mt-1 text-sm font-bold text-primary break-all">{value}</p>
        {sub && <p className="text-xs text-muted-foreground">{sub}</p>}
      </div>
    </>
  );
  const cls = "block rounded-3xl bg-white p-6 shadow-soft ring-1 ring-border/70 transition hover:-translate-y-0.5 hover:shadow-elevated";
  return href ? <a href={href} className={cls}>{inner}</a> : <div className={cls}>{inner}</div>;
}

function IllustrationMail({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="mailg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#EF233C" />
          <stop offset="1" stopColor="#D90429" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="90" fill="rgba(255,255,255,0.06)" />
      <rect x="45" y="65" width="110" height="75" rx="10" fill="#fff" />
      <path d="M45 75l55 40 55-40" stroke="url(#mailg)" strokeWidth="4" fill="none" />
      <rect x="45" y="65" width="110" height="10" fill="url(#mailg)" opacity="0.15" />
      <circle cx="150" cy="65" r="10" fill="url(#mailg)" />
    </svg>
  );
}
