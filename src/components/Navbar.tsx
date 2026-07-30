import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ShieldCheck } from "lucide-react";

const links = [
  { to: "/", label: "الرئيسية" },
  { to: "/about", label: "من نحن" },
  { to: "/how-it-works", label: "كيف تعمل" },
  { to: "/cases", label: "قصص النجاح" },
  { to: "/faq", label: "الأسئلة الشائعة" },
  { to: "/contact", label: "تواصل" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-white/10 glass shadow-soft"
          : "bg-transparent",
      ].join(" ")}
    >
      <div className="container-x flex h-16 items-center justify-between md:h-20">
        
        {/* الشعار الجديد بخلفية بيضاء ناصعة لاظهار التفاصيل */}
        <Link
          to="/"
          className="flex items-center gap-3 group"
          aria-label="الصفحة الرئيسية"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white p-1.5 shadow-md ring-1 ring-white/20 md:h-12 md:w-12 transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_20px_rgba(255,255,255,0.25)]">
            <img
              src="/The-Emirates.svg"
              alt="شعار منصة شكاوى المستهلك"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="flex flex-col">
            {/* التعديل هنا فقط: أبيض قبل السكرول وأسود بعد السكرول */}
            <span
              className={`text-base font-bold md:text-lg tracking-tight transition-colors duration-300 ${
                scrolled ? "text-black" : "text-white"
              }`}
            >
              منصة شكاوى المستهلك
            </span>
            <span className="hidden text-[10px] font-bold text-accent md:block">
              التوثيق والمتابعة المعتمدة
            </span>
          </div>
        </Link>

        {/* الروابط للشاشات الكبيرة */}
        <nav className="hidden items-center gap-1 rounded-full border border-white/10 glass p-1.5 shadow-soft md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-full px-4 py-2 text-xs font-semibold text-muted-foreground transition-all duration-200 hover:bg-white/10 hover:text-foreground"
              activeProps={{
                className: "gradient-accent text-background font-bold shadow-glow hover:text-background",
              }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* زر الإجراء السريع (CTA) */}
        <div className="hidden md:block">
          <Link
            to="/"
            hash="complaint-form"
            className="group inline-flex items-center gap-2 rounded-full gradient-accent px-5 py-2.5 text-xs font-bold text-background shadow-glow transition-all duration-300 hover:shadow-[0_8px_25px_-4px_rgba(6,182,212,0.6)] hover:-translate-y-0.5"
          >
            <ShieldCheck className="h-4 w-4" />
            <span>قدم شكوى</span>
          </Link>
        </div>

        {/* زر قائمة الموبايل */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-full border border-white/10 bg-surface/50 p-2 text-foreground backdrop-blur transition-colors hover:bg-white/10 md:hidden"
          aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* القائمة المنسدلة للموبايل */}
      {open && (
        <div className="border-b border-white/10 glass md:hidden animate-fade-up">
          <nav className="container-x flex flex-col gap-1 p-4">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="rounded-2xl px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-white/5"
                activeProps={{ className: "bg-accent/10 text-accent font-bold border border-accent/20" }}
                activeOptions={{ exact: l.to === "/" }}
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-2 border-t border-white/10 pt-3">
              <Link
                to="/"
                hash="complaint-form"
                className="flex items-center justify-center gap-2 rounded-2xl gradient-accent py-3 text-sm font-bold text-background shadow-glow"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>قدم شكوى الآن</span>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}