import { Link } from "@tanstack/react-router";
import { Mail, ShieldCheck, Sparkles } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-border bg-primary text-primary-foreground">
      <div className="container-x py-14">
        <div className="grid gap-10 md:grid-cols-4">
          
          {/* العمود الأول: الشعار والوصف */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-3">
              <LogoMark className="h-12 w-12" />
              <div className="flex flex-col">
                <span className="text-lg font-bold tracking-tight">منصة شكاوى المستهلك</span>
                <span className="text-xs text-accent font-semibold">التوثيق والمتابعة المعتمدة</span>
              </div>
            </Link>
            
            <p className="mt-4 max-w-md text-sm leading-relaxed text-secondary">
              منصة مستقلة تساعد المستهلكين في الإمارات على توثيق شكاواهم بطريقة منظمة وسريعة، وتقديم الإرشاد المناسب للجهات المختصة.
            </p>
            
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-surface/10 px-3 py-1.5 text-xs font-medium text-secondary border border-border/40 backdrop-blur-sm">
              <ShieldCheck className="h-3.5 w-3.5 text-accent" />
              <span>منصة مستقلة — غير حكومية</span>
            </div>
          </div>

          {/* العمود الثاني: الروابط الرئيسية */}
          <div>
            <h4 className="text-sm font-bold text-primary-foreground tracking-wide">روابط المنصة</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-secondary">
              <li>
                <Link to="/about" className="transition-colors hover:text-accent">
                  من نحن
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="transition-colors hover:text-accent">
                  كيف تعمل المنصة
                </Link>
              </li>
              <li>
                {/* 🌟 إضافة رابط الصفحة الجديدة */}
                <Link to="/cases" className="inline-flex items-center gap-1.5 transition-colors hover:text-accent">
                  <span>قصص النجاح</span>
                  <span className="rounded-full bg-accent/20 px-1.5 py-0.5 text-[9px] font-bold text-accent">جديد</span>
                </Link>
              </li>
              <li>
                <Link to="/faq" className="transition-colors hover:text-accent">
                  الأسئلة الشائعة
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-accent">
                  تواصل معنا
                </Link>
              </li>
            </ul>
          </div>

          {/* العمود الثالث: روابط قانونية والتواصل */}
          <div>
            <h4 className="text-sm font-bold text-primary-foreground tracking-wide">روابط قانونية</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-secondary">
              <li>
                <Link to="/privacy" className="transition-colors hover:text-accent">
                  سياسة الخصوصية
                </Link>
              </li>
              <li>
                <Link to="/terms" className="transition-colors hover:text-accent">
                  الشروط والأحكام
                </Link>
              </li>
              <li className="pt-2">
                <a
                  href="mailto:moetshakawi-uae@gmail.com"
                  className="inline-flex items-center gap-2 rounded-xl bg-surface/5 p-2.5 text-xs text-secondary transition-colors hover:bg-surface/10 hover:text-primary-foreground border border-border/30"
                >
                  <Mail className="h-4 w-4 text-accent" />
                  <span>moetshakawi-uae@gmail.com</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* الجزء السفلي والحقوق */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border/40 pt-6 text-xs text-secondary/80 md:flex-row md:items-center">
          <p>© {year} منصة شكاوى المستهلك المستقلة. جميع الحقوق محفوظة.</p>
          <p className="max-w-2xl leading-relaxed">
            إشعار: هذه منصة مستقلة ولا تمثل أي جهة حكومية أو وزارة أو بلدية أو شرطة في دولة الإمارات العربية المتحدة.
          </p>
        </div>
      </div>
    </footer>
  );
}

function LogoMark({ className }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center rounded-full bg-surface p-1.5 shadow-soft border border-border ${className ?? ""}`}>
      <img
        src="/The-Emirates.svg"
        alt="شعار منصة شكاوى المستهلك"
        className="h-full w-full object-contain"
        loading="eager"
        decoding="async"
      />
    </div>
  );
}

export { LogoMark };