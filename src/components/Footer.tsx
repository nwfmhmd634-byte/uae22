import { Link } from "@tanstack/react-router";
import { Mail, ShieldCheck } from "lucide-react";
import logoAsset from "@/assets/logo.png.asset.json";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 border-t border-border/60 bg-primary text-white">
      <div className="container-x py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2">
              <LogoMark className="h-14 w-14" />
              <span className="text-lg font-bold">كككككككككككككككككككككك</span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">
              منصة مستقلة تساعد المستهلكين في الإمارات على توثيق شكاواهم بطريقة منظمة وسريعة، وتقديم الإرشاد المناسب
              للجهات المختصة.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1.5 text-xs text-white/80 ring-1 ring-white/10">
              <ShieldCheck className="h-3.5 w-3.5" />
              منصة مستقلة — غير حكومية
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">روابط</h4>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              <li>
                <Link to="/about" className="hover:text-white">
                  من نحن
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="hover:text-white">
                  كيف تعمل المنصة
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-white">
                  الأسئلة الشائعة
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white">
                  تواصل معنا
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">قانوني</h4>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              <li>
                <Link to="/privacy" className="hover:text-white">
                  سياسة الخصوصية
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-white">
                  الشروط والأحكام
                </Link>
              </li>
              <li>
                <a
                  href="mailto:moetshakawi-uae@gmail.com"
                  className="inline-flex items-center gap-1.5 hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5" />
                  moetshakawi-uae@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/60 md:flex-row md:items-center">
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
    <img
      src={logoAsset.url}
      alt="شعار منصة شكاوى المستهلك"
      className={`rounded-full object-cover ring-2 ring-accent/60 ring-offset-2 ring-offset-white shadow-md ${className ?? ""}`}
      loading="eager"
      decoding="async"
    />
  );
}

export { LogoMark };
