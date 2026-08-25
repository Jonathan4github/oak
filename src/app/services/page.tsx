import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, GraduationCap, Languages, ScrollText } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Process } from "@/components/home/process";
import { curricula, examBoards, services, subjects } from "@/lib/content";
import { cta } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "One-to-one tutoring, reading intervention, exam preparation, group classes, summer bootcamps, creative writing, public speaking, homework support, teacher training, school consultancy and parent coaching.",
  alternates: { canonical: "/services" },
};

const panels = [
  { icon: GraduationCap, title: "Subjects", items: subjects },
  { icon: ScrollText, title: "Examinations", items: examBoards },
  { icon: Languages, title: "Curricula", items: curricula },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our services"
        breadcrumbs={[{ label: "Services" }]}
        title={<>Eleven ways we support learners, families and schools.</>}
        lead="Every programme starts the same way — with an honest look at where your child actually is. What follows is shaped entirely around what we find."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={cta.tutor.href} size="lg">
            Find a Tutor
            <ArrowUpRight className="h-4 w-4" />
          </ButtonLink>
          <ButtonLink href={cta.experience.href} variant="gold" size="lg">
            Book a Free Oak Experience
          </ButtonLink>
        </div>
      </PageHeader>

      <Section tone="white" className="pt-4 sm:pt-6">
        <Container>
          <RevealGroup className="grid gap-5 md:grid-cols-2 xl:grid-cols-3" stagger={0.06}>
            {services.map((service) => (
              <RevealItem key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex h-full flex-col rounded-4xl border border-oak-900/8 bg-cream p-8 transition-all duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1.5 hover:border-oak-600/25 hover:bg-white hover:shadow-lift"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-oak-100 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-wider text-oak-700">
                      {service.ages}
                    </span>
                    {service.featured && (
                      <span className="rounded-full bg-gold-400/25 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-wider text-gold-600">
                        Most requested
                      </span>
                    )}
                  </div>
                  <h2 className="mt-6 font-display text-[1.45rem] leading-snug font-semibold text-oak-950">
                    {service.title}
                  </h2>
                  <p className="mt-3 flex-1 text-[0.94rem] leading-relaxed text-ink-muted">{service.blurb}</p>
                  <span className="mt-7 flex items-center justify-between border-t border-oak-900/8 pt-5 text-sm font-semibold text-oak-700">
                    {service.format}
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* What we cover */}
      <Section tone="mint">
        <Container>
          <SectionHeading
            eyebrow="What we cover"
            title={<>Subjects, examinations and curricula.</>}
            lead="If what you need is not listed, ask anyway — our tutor network is wider than this page."
          />
          <RevealGroup className="mt-14 grid gap-5 lg:grid-cols-3">
            {panels.map(({ icon: Icon, title, items }) => (
              <RevealItem key={title}>
                <div className="h-full rounded-4xl border border-oak-900/8 bg-white p-8 shadow-soft">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-oak-100 text-oak-700">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-5 font-display text-[1.3rem] font-semibold text-oak-950">{title}</h3>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-oak-900/10 px-3 py-1.5 text-[0.83rem] text-ink-muted"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <Process />

      {/* Original brand collateral — reassuring for parents who found us on Instagram */}
      <Section tone="white">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="From our socials"
            title={<>You may already have seen us.</>}
            lead="The flyers our community shares — now with a permanent home."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {[
              { src: "/media/flyer-services.jpg", alt: "Oak Academy — what do we offer? Premium tutoring, home and abroad" },
              { src: "/media/flyer-funstories.jpg", alt: "Funstories Reading & Writing Club at the Akada Children's Book Festival" },
            ].map((image, i) => (
              <Reveal key={image.src} delay={i * 0.08}>
                <div className="overflow-hidden rounded-4xl border border-oak-900/8 bg-cream shadow-soft">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={1000}
                    height={1400}
                    sizes="(max-width: 768px) 90vw, 45vw"
                    className="h-auto w-full"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
