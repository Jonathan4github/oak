import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  // `relative` by default: sections layer blurred decoration behind their content,
  // and a static container would let that decoration paint over the copy.
  return <div className={cn("relative mx-auto w-full max-w-[78rem] px-5 sm:px-8", className)}>{children}</div>;
}

export function Section({
  className,
  children,
  id,
  tone = "cream",
}: {
  className?: string;
  children: ReactNode;
  id?: string;
  tone?: "cream" | "white" | "mint" | "forest";
}) {
  const tones = {
    cream: "bg-cream text-ink",
    white: "bg-white text-ink",
    mint: "bg-oak-50 text-ink",
    forest: "bg-oak-950 text-white",
  } as const;

  return (
    <section id={id} className={cn("relative isolate py-20 sm:py-28", tones[tone], className)}>
      {children}
    </section>
  );
}

export function Eyebrow({
  children,
  tone = "dark",
  className,
}: {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 text-[0.7rem] font-bold uppercase tracking-[0.24em]",
        tone === "light" ? "text-gold-300" : "text-oak-600",
        className,
      )}
    >
      <span className={cn("h-px w-7", tone === "light" ? "bg-gold-300/60" : "bg-oak-500/50")} aria-hidden />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  tone = "dark",
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  tone?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" ? "mx-auto max-w-3xl items-center text-center" : "max-w-3xl",
        className,
      )}
    >
      {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
      <h2
        className={cn(
          "font-display text-balance-tight text-[2.1rem] leading-[1.1] font-semibold sm:text-[2.9rem]",
          tone === "light" ? "text-white" : "text-oak-950",
        )}
      >
        {title}
      </h2>
      {lead && (
        <p
          className={cn(
            "text-pretty-body text-[1.05rem] leading-relaxed",
            tone === "light" ? "text-oak-100/80" : "text-ink-muted",
          )}
        >
          {lead}
        </p>
      )}
    </div>
  );
}
