import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import {
  ShieldCheck, ArrowLeft, FileText, Search, CheckCircle2, BadgeCheck,
} from "lucide-react";

/**
 * Mounts a Vanta.NET WebGL background on the given ref and tears it down on
 * unmount. Skips initialization entirely if the user prefers reduced motion —
 * the section still looks intentional thanks to the CSS fallback background
 * set on the container div (see Hero below).
 */
function useVantaNet(options: { color: number; backgroundColor: number }) {
  const vantaRef = useRef<HTMLDivElement>(null);
  const effectRef = useRef<{ destroy: () => void } | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !vantaRef.current) return;

    let cancelled = false;

    (async () => {
      const THREE = await import("three");

      // vanta.net.min checks for a global THREE in some builds — set it
      // before importing vanta so its internal resolution finds it.
      (window as any).THREE = THREE;

      const vantaModule = await import("vanta/dist/vanta.net.min");

      // Try every shape esbuild/Vite might produce for this UMD build.
      const NET =
        (vantaModule as any).default?.default ??
        (vantaModule as any).default ??
        (vantaModule as any);

      if (cancelled || !vantaRef.current || typeof NET !== "function") {
        console.error("Could not resolve a callable NET function from vanta module.");
        return;
      }

      effectRef.current = NET({
        el: vantaRef.current,
        THREE,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.0,
        minWidth: 200.0,
        scale: 1.0,
        scaleMobile: 1.0,
        color: options.color,
        backgroundColor: options.backgroundColor,
        points: 9.0,
        maxDistance: 22.0,
        spacing: 17.0,
        showDots: true,
      });
    })();

    return () => {
      cancelled = true;
      effectRef.current?.destroy();
      effectRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options.color, options.backgroundColor]);

  return vantaRef;
}

function Hero() {
  // Colors pulled from the brand palette: deep navy background (--primary),
  // accent red network lines/dots (--accent). If you change the palette,
  // update these two hex values to match.
  const vantaRef = useVantaNet({ color: 0xef233c, backgroundColor: 0x2b2d42 });

  const pipeline = [
    { icon: FileText, label: "استلام الشكوى", state: "done" as const },
    { icon: Search, label: "مراجعة وتوثيق", state: "active" as const },
    { icon: CheckCircle2, label: "حل وإغلاق", state: "pending" as const },
  ];

  return (
    <section className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
      {/* Vanta.NET animated background — bg-primary is the fallback shown
          before WebGL mounts, and permanently for prefers-reduced-motion users */}
      <div ref={vantaRef} className="absolute inset-0 -z-20 bg-primary" aria-hidden="true" />

      {/* Readability overlay — darkens top/bottom edges so text stays crisp
          over the animated network regardless of where nodes cluster */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-primary/50 via-primary/10 to-primary/60"
      />

      <div className="container-x relative z-10 grid gap-14 lg:grid-cols-[1.7fr_0.9fr] lg:items-center">
        {/* Text column — wrapped in a translucent glass panel for readability over Vanta */}
<div className="rounded-2xl bg-black/10 p-6 backdrop-blur-sm ring-1 ring-white/10 sm:p-8 md:p-10 lg:-mx-40 lg:w-[calc(100%+3rem)]">          <div
            className="animate-fade-up inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium tracking-wide text-white ring-1 ring-white/20 backdrop-blur"
            style={{ animationDelay: "0ms" }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/70 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            منصة مستقلة — غير حكومية
          </div>

          <h1
            className="animate-fade-up mt-6 text-4xl font-extrabold leading-[1.15] tracking-tight text-white md:text-5xl lg:text-[3.75rem] text-balance"
            style={{ animationDelay: "80ms" }}
          >
            صوتك يستحق أن يُسمع.
            <br />
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-l from-accent to-highlight bg-clip-text text-transparent">
                سجّل شكواك بثقة.
              </span>
              <span className="absolute inset-x-0 bottom-1.5 -z-0 h-3 bg-accent/25" />
            </span>
          </h1>

          <p
            className="animate-fade-up mt-6 max-w-xl text-lg leading-relaxed text-white/70"
            style={{ animationDelay: "160ms" }}
          >
            منصة إماراتية مستقلة تساعدك على توثيق شكاواك بطريقة منظّمة وسريعة،
            مع الحفاظ التام على سرية بياناتك.
          </p>

          <div
            className="animate-fade-up mt-9 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "240ms" }}
          >
            <a
              href="#complaint-form"
              className="group inline-flex items-center gap-2 rounded-full gradient-accent px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_50px_-12px_rgba(239,35,66,0.6)]"
            >
              ابدأ الشكوى الآن
              <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            </a>
            <Link
              to="/how-it-works"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition-colors duration-300 hover:bg-white/10"
            >
              كيف تعمل المنصة؟
            </Link>
          </div>

          <dl
            className="animate-fade-up mt-11 grid grid-cols-3 gap-6 border-t border-white/15 pt-7 text-start"
            style={{ animationDelay: "320ms" }}
          >
            {[
              { k: "سرية تامة", v: "بياناتك محمية" },
              { k: "استجابة سريعة", v: "خلال 48 ساعة" },
              { k: "7 إمارات", v: "تغطية كاملة" },
            ].map((it) => (
              <div key={it.k}>
                <dt className="text-sm font-semibold text-white">{it.k}</dt>
                <dd className="mt-0.5 text-xs text-white/60">{it.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Visual column — status card stays bright/white, pops beautifully
            against the dark animated network behind it */}
        <div
          className="animate-fade-up relative lg:pr-4"
          style={{ animationDelay: "200ms" }}
        >
          <div className="relative overflow-hidden rounded-3xl bg-white p-7 shadow-elevated ring-1 ring-white/10 transition-shadow duration-500 hover:shadow-[0_28px_90px_-20px_rgba(0,0,0,0.55)] md:p-8">
            {/* Card header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl gradient-primary text-white shadow-soft">
                  <BadgeCheck className="h-4.5 w-4.5" />
                </span>
                <div className="leading-tight">
                  <p className="text-sm font-bold text-primary">متابعة لحظية</p>
                  {/* <p className="mt-0.5 text-xs text-muted-foreground">شكوى رقم CX-2026-0412</p> */}
                </div>
              </div>
              <span className="rounded-full bg-accent/10 px-3 py-1 text-[11px] font-bold text-accent">
                قيد المراجعة
              </span>
            </div>

            {/* Pipeline */}
            <ol className="relative mt-8 space-y-6">
              <div
                aria-hidden
                className="absolute right-[19px] top-2 h-[calc(100%-1rem)] w-px bg-border"
              />
              {pipeline.map((step) => (
                <li key={step.label} className="relative flex items-center gap-4">
                  <span
                    className={[
                      "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ring-4 ring-white transition-transform duration-300",
                      step.state === "done" && "bg-primary text-white",
                      step.state === "active" && "gradient-accent text-white animate-pulse",
                      step.state === "pending" && "bg-muted text-muted-foreground",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    <step.icon className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <p
                      className={[
                        "text-sm font-bold",
                        step.state === "pending" ? "text-muted-foreground" : "text-primary",
                      ].join(" ")}
                    >
                      {step.label}
                    </p>
                    {step.state === "active" && (
                      <p className="text-xs font-medium text-accent">جارٍ العمل عليها الآن</p>
                    )}
                  </div>
                </li>
              ))}
            </ol>

            {/* Footer stat row */}
            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-border/70 pt-6">
              <div>
                <p className="text-xl font-black tracking-tight text-primary">36 ساعة</p>
                <p className="mt-0.5 text-xs text-muted-foreground">متوسط أول رد</p>
              </div>
              <div>
                <p className="text-xl font-black tracking-tight text-primary">92%</p>
                <p className="mt-0.5 text-xs text-muted-foreground">نسبة المعالجة</p>
              </div>
            </div>
          </div>

          {/* Floating badge */}
          <div className="absolute -bottom-5 -right-5 hidden items-center gap-2.5 rounded-2xl bg-white px-4 py-3 shadow-soft ring-1 ring-border/70 sm:flex">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/10">
              <ShieldCheck className="h-3.5 w-3.5 text-accent" />
            </span>
            <span className="text-xs font-bold text-primary">بياناتك مشفّرة بالكامل</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export { Hero };
