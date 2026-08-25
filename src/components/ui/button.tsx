import Link from "next/link";
import { cn } from "@/lib/cn";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "gold" | "outline" | "ghost" | "light";
type Size = "sm" | "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 ease-[var(--ease-out-expo)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-55";

const variants: Record<Variant, string> = {
  primary:
    "bg-oak-700 text-white shadow-[0_10px_30px_-12px_rgba(11,96,53,0.7)] hover:bg-oak-800 hover:shadow-[0_18px_40px_-14px_rgba(11,96,53,0.8)] hover:-translate-y-0.5",
  gold:
    "bg-gold-400 text-oak-950 shadow-[0_10px_30px_-12px_rgba(209,154,34,0.75)] hover:bg-gold-300 hover:-translate-y-0.5",
  outline:
    "border border-oak-800/20 bg-white/70 text-oak-900 backdrop-blur hover:border-oak-700/50 hover:bg-white hover:-translate-y-0.5",
  ghost: "text-oak-800 hover:bg-oak-50",
  light:
    "bg-white text-oak-900 shadow-[0_10px_30px_-14px_rgba(0,0,0,0.5)] hover:bg-cream hover:-translate-y-0.5",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-[0.95rem]",
  lg: "px-8 py-4 text-base",
};

type ButtonProps = {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps & ComponentProps<"button">) {
  return (
    <button className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  children,
  href,
  ...props
}: ButtonProps & ComponentProps<typeof Link>) {
  return (
    <Link href={href} className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {children}
    </Link>
  );
}
