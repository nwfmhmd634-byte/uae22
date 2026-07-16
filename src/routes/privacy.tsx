import { createFileRoute } from "@tanstack/react-router";
import { Section } from "../components/Section";

const TITLE = "سياسة الخصوصية — منصة شكاوى المستهلك";
const DESC = "كيف نجمع بياناتك ونستخدمها ونحميها في منصتنا المستقلة.";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: "/privacy" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <>
      <section className="pt-32 pb-10 gradient-hero">
        <div className="container-x max-w-3xl text-center">
          <h1 className="text-4xl font-extrabold text-primary md:text-5xl text-balance">
            سياسة الخصوصية
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">آخر تحديث: {new Date().toLocaleDateString("ar-AE")}</p>
        </div>
      </section>

      <Section>
        <article className="prose-legal">
          <Block title="مقدمة">
            نلتزم بحماية خصوصية زوار ومستخدمي المنصة. توضح هذه السياسة أنواع البيانات
            التي نجمعها، طريقة استخدامها، وسبل حمايتها.
          </Block>
          <Block title="المعلومات التي نجمعها">
            <ul className="list-disc space-y-1.5 ps-6">
              <li>الاسم الكامل، رقم الهاتف، والبريد الإلكتروني عند تقديم شكوى.</li>
              <li>الإمارة وفئة الشكوى وتفاصيلها.</li>
              <li>بيانات تقنية محدودة (مثل نوع المتصفح) لأغراض الأمان وتحسين الخدمة.</li>
            </ul>
          </Block>
          <Block title="الغرض من الاستخدام">
            نستخدم بياناتك لدراسة الشكوى، والرد عليك، وتوجيهك للجهة المختصة عند الحاجة،
            دون استخدامها لأي غرض تسويقي.
          </Block>
          <Block title="ملفات تعريف الارتباط (Cookies)">
            نستخدم ملفات تعريف ارتباط أساسية لضمان عمل الموقع بشكل صحيح، ولا نستخدم
            ملفات تتبع إعلانية دون موافقتك.
          </Block>
          <Block title="الأمان">
            نطبق ضوابط تقنية وإدارية معقولة لحماية بياناتك من الوصول أو الاستخدام غير المصرح به،
            بما في ذلك التشفير أثناء النقل.
          </Block>
          <Block title="فترة الاحتفاظ">
            نحتفظ بالبيانات للفترة اللازمة لدراسة الشكوى ومتابعتها، ثم يتم إتلافها وفق سياساتنا الداخلية.
          </Block>
          <Block title="حقوقك">
            يحق لك طلب الوصول إلى بياناتك أو تصحيحها أو حذفها بمراسلتنا على
            <a href="mailto:moetshakawi-uae@gmail.com" className="text-accent hover:underline"> moetshakawi-uae@gmail.com</a>.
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
