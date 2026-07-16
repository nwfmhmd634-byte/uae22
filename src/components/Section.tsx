import type { ReactNode } from "react";

export function Section({
  id, eyebrow, title, description, children, className, contained = true,
}: {
  id?: string; eyebrow?: string; title?: string; description?: string;
  children: ReactNode; className?: string; contained?: boolean;
}) {
  const inner = (
    <>
      {(eyebrow || title || description) && (
        <div className="mx-auto mb-12 max-w-2xl text-center">
          {eyebrow && (
            <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
              {eyebrow}
            </span>
          )}
          {title && (
            <h2 className="mt-3 text-3xl font-bold text-balance text-primary md:text-4xl">
              {title}
            </h2>
          )}
          {description && (
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              {description}
            </p>
          )}
        </div>
      )}
      {children}
    </>
  );
  return (
    <section id={id} className={["py-20 md:py-28", className ?? ""].join(" ")}>
      {contained ? <div className="container-x">{inner}</div> : inner}
    </section>
  );
}
