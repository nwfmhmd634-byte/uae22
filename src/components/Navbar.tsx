import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { to: "/", label: "الرئيسية" },
  { to: "/about", label: "من نحن" },
  { to: "/how-it-works", label: "كيف تعمل" },
  { to: "/faq", label: "الأسئلة الشائعة" },
  { to: "/contact", label: "تواصل" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const overHero = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const solid = scrolled || !overHero;

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        solid
          ? "border-b border-border/60 bg-white/85 backdrop-blur-md shadow-soft"
          : "bg-transparent",
      ].join(" ")}
    >
      <div className="container-x flex h-16 items-center justify-between md:h-20">
        <Link
          to="/"
           className="flex items-center gap-2.5 md:me-6 md:-ms-25"
          aria-label="الصفحة الرئيسية"
        >
          <img
            src="/الاماراتت.png"
            alt="شعار منصة شكاوى المستهلك"
            className="h-12 w-12 rounded-full object-cover ring-2 ring-ring ring-offset-2 ring-offset-background md:h-14 md:w-14"
          />
          <span
            className={[
              "text-base font-bold md:text-lg transition-colors duration-300",
              solid ? "text-primary" : "text-white drop-shadow-sm",
            ].join(" ")}
          >
            منصة شكاوى المستهلك
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={[
                "rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300",
                solid
                  ? "text-primary/80 hover:bg-primary/5 hover:text-primary"
                  : "text-white/90 hover:bg-white/10 hover:text-white drop-shadow-sm",
              ].join(" ")}
              activeProps={{
                className: solid ? "bg-primary/5 text-primary" : "bg-white/15 text-white",
              }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className={[
            "rounded-full p-2 transition-colors duration-300 md:hidden",
            solid ? "text-primary hover:bg-primary/5" : "text-white hover:bg-white/10",
          ].join(" ")}
          aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border/60 bg-white md:hidden">
          <nav className="container-x flex flex-col py-3">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="rounded-lg px-3 py-3 text-sm font-medium text-primary/90 hover:bg-muted"
                activeProps={{ className: "bg-muted text-primary" }}
                activeOptions={{ exact: l.to === "/" }}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}