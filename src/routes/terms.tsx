import { createFileRoute } from "@tanstack/react-router";
import { Section } from "../components/Section";

const TITLE = "الشروط والأحكام — منصة شكاوى المستهلك";
const DESC = "الشروط والأحكام التي تحكم استخدامك لمنصتنا المستقلة.";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: "/terms" },
    ],
    links: [{ rel: "canonical", href: "/terms" }],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <>
      <section className="pt-32 pb-10 gradient-hero">
        <div className="container-x max-w-3xl text-center">
          <h1 className="text-4xl font-extrabold text-primary md:text-5xl text-balance">
            الشروط والأحكام
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">آخر تحديث: {new Date().toLocaleDateString("ar-AE")}</p>
        </div>
      </section>

      <Section>
        <article>
          <Block title="قبول الشروط">
            باستخدامك للمنصة فإنك توافق على الالتزام بهذه الشروط. إذا كنت لا توافق، يرجى عدم استخدام المنصة.
          </Block>
          <Block title="مسؤوليات المستخدم">
            <ul className="list-disc space-y-1.5 ps-6">
              <li>تقديم معلومات صحيحة وكاملة عند تسجيل الشكوى.</li>
              <li>الامتناع عن أي محتوى مسيء أو مخالف للقوانين المعمول بها.</li>
              <li>عدم استخدام المنصة لأغراض تجارية أو دعائية.</li>
            </ul>
          </Block>
          <Block title="حدود المسؤولية">
            المنصة تقدم خدمة توثيق وإرشاد فقط، ولا تضمن نتيجة محددة لأي شكوى، كما لا تعتبر
            مسؤولة عن قرارات الجهات الأخرى.
          </Block>
          <Block title="الاستخدام المقبول">
            يُمنع استخدام المنصة لإرسال محتوى ضار، أو محاولة اختراق أنظمتها، أو إرسال شكاوى مكررة أو كيدية.
          </Block>
          <Block title="الملكية الفكرية">
            جميع محتويات المنصة (نصوص، تصميم، شعارات) مملوكة لمشغّلي المنصة، ولا يجوز نسخها دون إذن مسبق.
          </Block>
          <Block title="التعديلات">
            نحتفظ بحق تعديل هذه الشروط في أي وقت، ويُعتبر استمرار استخدامك للمنصة موافقةً على التحديثات.
          </Block>
          <Block title="إشعار الاستقلالية">
            هذه منصة مستقلة ولا تمثّل أي جهة حكومية أو رسمية في دولة الإمارات العربية المتحدة.
          </Block>
        </article>
      </Section>
    </>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-8 rounded-2xl bg-white p-6 shadow-soft ring-1 ring-border/70 md:p-8">
      <h2 className="text-lg font-bold text-primary md:text-xl">{title}</h2>
      <div className="mt-3 text-sm leading-loose text-muted-foreground">{children}</div>
    </section>
  );
}
