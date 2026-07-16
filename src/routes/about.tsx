import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Target, Eye, Heart, Scale, Users } from "lucide-react";
import { Section } from "../components/Section";

const TITLE = "من نحن — منصة شكاوى المستهلك المستقلة";
const DESC = "تعرّف على مهمتنا ورؤيتنا وقيمنا كمنصة إماراتية مستقلة تعنى بشكاوى المستهلك.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="pt-32 pb-10 gradient-hero">
        <div className="container-x max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1.5 text-xs font-semibold text-primary shadow-soft ring-1 ring-border">
            <ShieldCheck className="h-3.5 w-3.5 text-accent" /> منصة مستقلة
          </span>
          <h1 className="mt-5 text-4xl font-extrabold text-primary md:text-5xl text-balance">
            من نحن
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            منصة إماراتية مستقلة تعمل على تمكين المستهلك من توثيق شكواه بطريقة منظمة،
            سريعة، وسرية، بعيداً عن التعقيد.
          </p>
        </div>
      </section>

      <Section title="مهمتنا ورؤيتنا وقيمنا">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { icon: Target, t: "مهمتنا", d: "أن نمنح المستهلك في الإمارات أداة عصرية لتوثيق شكاواه بسهولة وشفافية." },
            { icon: Eye, t: "رؤيتنا", d: "أن نكون المرجع المستقل الأول لتوثيق شكاوى المستهلك في المنطقة." },
            { icon: Heart, t: "قيمنا", d: "النزاهة، السرية، الاحترام، والالتزام بحياد كامل تجاه جميع الأطراف." },
          ].map((c) => (
            <div key={c.t} className="rounded-3xl bg-white p-8 shadow-soft ring-1 ring-border/70">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                <c.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-primary">{c.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-white" title="قصتنا">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-base leading-loose text-muted-foreground">
            انطلقت المنصة من قناعة بأن المستهلك يستحق قناة مستقلة يعبّر فيها عن شكواه بحرية،
            دون تعقيدات إدارية، ومع الحفاظ الكامل على خصوصيته. عملنا على تصميم تجربة عصرية،
            سريعة، وسهلة الاستخدام، تُشعِر المستخدم بالثقة والاحترام في كل خطوة.
          </p>
        </div>
      </Section>

      <Section title="كيف نراجع الشكاوى">
        <div className="grid gap-6 md:grid-cols-2">
          {[
            { icon: Scale, t: "حياد كامل", d: "نتعامل مع كل شكوى بحيادية دون انحياز لأي طرف." },
            { icon: Users, t: "فريق مختص", d: "يقوم فريق مؤهل بمراجعة كل شكوى قبل توجيهها أو الرد عليها." },
          ].map((c) => (
            <div key={c.t} className="flex items-start gap-5 rounded-3xl bg-white p-6 shadow-soft ring-1 ring-border/70">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl gradient-primary text-white">
                <c.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-primary">{c.t}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{c.d}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-dashed border-accent/40 bg-accent/5 p-6 text-center">
          <p className="text-sm font-medium text-primary">
            <ShieldCheck className="me-2 inline h-4 w-4 text-accent" />
            هذه منصة مستقلة ولا تمثّل أي جهة حكومية أو رسمية في دولة الإمارات العربية المتحدة.
          </p>
        </div>
      </Section>
    </>
  );
}
