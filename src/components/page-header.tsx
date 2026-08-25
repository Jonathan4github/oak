import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container, Eyebrow } from "@/components/ui/section";
import { cn } from "@/lib/cn";

/** Shared masthead for every interior page. */
export function PageHeader({
  eyebrow,
  title,
  lead,
  breadcrumbs,
  children,
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  breadcrumbs?: { label: string; href?: string }[];
  children?: ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("grain relative isolate overflow-hidden bg-cream pb-16 pt-32 sm:pb-20 sm:pt-40", className)}>
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 -top-32 h-[30rem] w-[30rem] rounded-full bg-oak-200/45 blur-[110px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-10 h-[24rem] w-[24rem] rounded-full bg-gold-200/40 blur-[110px]"
      />
      <Container className="relative">
        {breadcrumbs && (
          <nav aria-label="Breadcrumb" className="mb-7">
            <ol className="flex flex-wrap items-center gap-1.5 text-[0.8rem] text-ink-muted">
              <li>
                <Link href="/" className="transition-colors hover:text-oak-700">
                  Home
                </Link>
              </li>
              {breadcrumbs.map((crumb) => (
                <li key={crumb.label} className="flex items-center gap-1.5">
                  <ChevronRight className="h-3.5 w-3.5 opacity-50" aria-hidden />
                  {crumb.href ? (
                    <Link href={crumb.href} className="transition-colors hover:text-oak-700">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="font-medium text-oak-800">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h1 className="mt-5 max-w-4xl font-display text-balance-tight text-[2.5rem] leading-[1.05] font-semibold text-oak-950 sm:text-[3.4rem]">
          {title}
        </h1>
        {lead && (
          <p className="mt-6 max-w-2xl text-pretty-body text-[1.08rem] leading-relaxed text-ink-muted">{lead}</p>
        )}
        {children && <div className="mt-9">{children}</div>}
      </Container>
    </header>
  );
}
