import { ArrowUpRight, CalendarCheck, Sparkles, UserSearch } from "lucide-react";
import Link from "next/link";
import { Container, Section } from "@/components/ui/section";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { cta } from "@/lib/site";

const cards = [
  { ...cta.consultation, icon: CalendarCheck, accent: "bg-oak-700 text-white", chip: "Most parents start here" },
  { ...cta.experience, icon: Sparkles, accent: "bg-gold-400 text-oak-950", chip: "Completely free" },
  { ...cta.tutor, icon: UserSearch, accent: "bg-white text-oak-900", chip: "Matched in 48 hours" },
];

/** The three primary conversion paths, given equal weight and room to breathe. */
export function CtaCards() {
  return (
    <Section tone="white" className="py-14 sm:py-16">
      <Container>
        <RevealGroup className="grid gap-4 md:grid-cols-3">
          {cards.map(({ label, sub, href, icon: Icon, accent, chip }) => (
            <RevealItem key={href}>
              <Link
                href={href}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-4xl border border-oak-900/10 bg-cream p-7 transition-all duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1.5 hover:border-oak-600/25 hover:shadow-lift"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className={`grid h-11 w-11 place-items-center rounded-2xl shadow-soft ${accent}`}>
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="rounded-full border border-oak-900/10 px-3 py-1 text-[0.66rem] font-bold uppercase tracking-wider text-ink-muted">
                      {chip}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-[1.35rem] leading-snug font-semibold text-oak-950">
                    {label}
                  </h3>
                  <p className="mt-2.5 text-[0.93rem] leading-relaxed text-ink-muted">{sub}</p>
                </div>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-oak-700">
                  Get started
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
