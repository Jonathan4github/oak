import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { RevealGroup, RevealItem, Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { services } from "@/lib/content";

export function ServicesPreview() {
  const featured = services.filter((s) => s.featured);
  const rest = services.filter((s) => !s.featured);

  return (
    <Section tone="white" id="services">
      <Container>
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Our services"
            title={<>Support built around your child &mdash; not a syllabus.</>}
            lead="From first sounds to final exams, and from one-to-one tutoring to whole-school consultancy."
          />
          <Reveal delay={0.1}>
            <ButtonLink href="/services" variant="outline" className="shrink-0">
              All services
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </ButtonLink>
          </Reveal>
        </div>

        <RevealGroup className="mt-14 grid gap-5 lg:grid-cols-3">
          {featured.map((service) => (
            <RevealItem key={service.slug}>
              <Link
                href={`/services/${service.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-4xl bg-oak-950 p-8 text-white shadow-lift transition-all duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1.5"
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-oak-600/40 blur-3xl transition-all duration-700 group-hover:bg-gold-400/30"
                />
                <div className="relative flex-1">
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-gold-300">
                    {service.ages}
                  </p>
                  <h3 className="mt-4 font-display text-[1.6rem] leading-tight font-semibold">{service.title}</h3>
                  <p className="mt-4 text-[0.95rem] leading-relaxed text-oak-100/75">{service.blurb}</p>
                </div>
                <span className="relative mt-8 inline-flex items-center gap-2 text-sm font-semibold text-gold-300">
                  Explore programme
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>

        <RevealGroup className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" stagger={0.05}>
          {rest.map((service) => (
            <RevealItem key={service.slug}>
              <Link
                href={`/services/${service.slug}`}
                className="group flex h-full flex-col justify-between gap-4 rounded-3xl border border-oak-900/8 bg-cream p-6 transition-all duration-400 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-oak-600/30 hover:bg-white hover:shadow-soft"
              >
                <div>
                  <h3 className="font-display text-[1.08rem] leading-snug font-semibold text-oak-950">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-[0.87rem] leading-relaxed text-ink-muted">{service.blurb}</p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-oak-600 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
