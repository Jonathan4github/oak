import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, Clock, Users } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Accordion } from "@/components/ui/accordion";
import { faqs, services } from "@/lib/content";
import { cta, site, waLink } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return { title: "Service not found" };

  return {
    title: service.title,
    description: service.blurb,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { title: `${service.title} · ${site.name}`, description: service.blurb },
  };
}

export default async function ServiceDetailPage({ params }: Params) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);
  const relevantFaqs = faqs.filter((f) => ["Lessons", "Matching", "Getting started"].includes(f.group)).slice(0, 6);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.detail,
    provider: { "@type": "EducationalOrganization", name: site.legalName, url: site.url },
    areaServed: "Worldwide (online)",
    audience: { "@type": "EducationalAudience", educationalRole: service.ages },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <PageHeader
        eyebrow={service.format}
        breadcrumbs={[{ label: "Services", href: "/services" }, { label: service.title }]}
        title={service.title}
        lead={service.blurb}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={`/book?intent=tutor&service=${service.slug}`} size="lg">
            Book this programme
            <ArrowUpRight className="h-4 w-4" />
          </ButtonLink>
          <ButtonLink
            href={waLink(`Hello Oak Academy, I'd like to ask about ${service.title} for my child.`)}
            variant="outline"
            size="lg"
            target="_blank"
          >
            Ask a question on WhatsApp
          </ButtonLink>
        </div>
      </PageHeader>

      <Section tone="white" className="pt-4 sm:pt-6">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <Reveal>
              <div className="prose-oak">
                <h2 className="font-display text-[1.9rem] leading-tight font-semibold text-oak-950">
                  What this programme actually involves
                </h2>
                <p className="mt-6 text-pretty-body text-[1.05rem] leading-relaxed text-ink-muted">
                  {service.detail}
                </p>

                <h3 className="mt-12 font-display text-[1.4rem] font-semibold text-oak-950">
                  What you can expect
                </h3>
                <ul className="mt-6 space-y-4">
                  {service.outcomes.map((outcome) => (
                    <li key={outcome} className="flex gap-4">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-oak-100 text-oak-700">
                        <Check className="h-3.5 w-3.5" aria-hidden />
                      </span>
                      <span className="text-pretty-body leading-relaxed text-ink-muted">{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <aside className="lg:sticky lg:top-32">
                <div className="rounded-4xl border border-oak-900/8 bg-cream p-8 shadow-soft">
                  <h2 className="font-display text-[1.3rem] font-semibold text-oak-950">At a glance</h2>
                  <dl className="mt-6 space-y-5">
                    <div className="flex gap-3">
                      <Users className="mt-0.5 h-4 w-4 shrink-0 text-oak-600" aria-hidden />
                      <div>
                        <dt className="text-[0.72rem] font-bold uppercase tracking-wider text-ink-muted">Ages</dt>
                        <dd className="mt-0.5 font-medium text-oak-950">{service.ages}</dd>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-oak-600" aria-hidden />
                      <div>
                        <dt className="text-[0.72rem] font-bold uppercase tracking-wider text-ink-muted">Format</dt>
                        <dd className="mt-0.5 font-medium text-oak-950">{service.format}</dd>
                      </div>
                    </div>
                  </dl>

                  <div className="mt-8 border-t border-oak-900/10 pt-7">
                    <p className="text-[0.93rem] leading-relaxed text-ink-muted">
                      Fees depend on level, subject, frequency and the type of support required. Tell us about your
                      child and we will send a personalised recommendation.
                    </p>
                    <ButtonLink href={cta.consultation.href} className="mt-6 w-full">
                      Book a Free Consultation
                    </ButtonLink>
                  </div>
                </div>
              </aside>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section tone="mint">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              <SectionHeading eyebrow="Good to know" title={<>Questions we hear most often.</>} />
            </Reveal>
            <Reveal delay={0.1}>
              <Accordion items={relevantFaqs.map(({ q, a }) => ({ q, a }))} />
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <SectionHeading eyebrow="Also worth considering" title={<>Other programmes families pair with this one.</>} />
          <RevealGroup className="mt-12 grid gap-5 md:grid-cols-3">
            {related.map((item) => (
              <RevealItem key={item.slug}>
                <Link
                  href={`/services/${item.slug}`}
                  className="group flex h-full flex-col rounded-4xl border border-oak-900/8 bg-cream p-7 transition-all duration-500 hover:-translate-y-1.5 hover:bg-white hover:shadow-lift"
                >
                  <h3 className="font-display text-[1.2rem] font-semibold text-oak-950">{item.title}</h3>
                  <p className="mt-2.5 flex-1 text-[0.9rem] leading-relaxed text-ink-muted">{item.blurb}</p>
                  <ArrowUpRight className="mt-6 h-4 w-4 text-oak-600 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>
    </>
  );
}
