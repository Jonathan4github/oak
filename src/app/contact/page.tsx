import type { Metadata } from "next";
import Image from "next/image";
import { Clock, Mail, MapPin, MessageCircle, Phone, ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Accordion } from "@/components/ui/accordion";
import { faqs } from "@/lib/content";
import { contact, cta, socials, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Talk to Oak Academy on WhatsApp, by phone or by email. We reply to every parent enquiry personally, Monday to Saturday.",
  alternates: { canonical: "/contact" },
};

const channels = [
  {
    icon: MessageCircle,
    label: "WhatsApp (fastest)",
    value: contact.whatsappDisplay,
    href: waLink("Hello Oak Academy, I'd like to speak to someone about tutoring."),
    note: "Our admin team monitors this all day.",
    external: true,
  },
  {
    icon: Phone,
    label: "Call us",
    value: contact.phoneDisplay,
    href: `tel:${contact.phone}`,
    note: "For enquiries and existing families.",
  },
  {
    icon: Mail,
    label: "Email",
    value: contact.email,
    href: `mailto:${contact.email}`,
    note: "Best for schools and detailed enquiries.",
  },
];

export default function ContactPage() {
  const quickFaqs = faqs.filter((f) => f.group === "Getting started");

  return (
    <>
      <PageHeader
        eyebrow="Contact us"
        breadcrumbs={[{ label: "Contact" }]}
        title={<>A real person will answer you.</>}
        lead="No ticket numbers, no automated replies. Message us and someone who actually knows our tutors will read it."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={cta.consultation.href} size="lg">
            Book a Free Consultation
            <ArrowUpRight className="h-4 w-4" />
          </ButtonLink>
          <ButtonLink
            href={waLink("Hello Oak Academy, I'd like to speak to someone about tutoring.")}
            variant="outline"
            size="lg"
            target="_blank"
          >
            Message on WhatsApp
          </ButtonLink>
        </div>
      </PageHeader>

      <Section tone="white" className="pt-4 sm:pt-6">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <RevealGroup className="grid gap-4 sm:grid-cols-1">
                {channels.map(({ icon: Icon, label, value, href, note, external }) => (
                  <RevealItem key={label}>
                    <a
                      href={href}
                      {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                      className="group flex items-center gap-5 rounded-4xl border border-oak-900/8 bg-cream p-6 transition-all duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-oak-600/25 hover:bg-white hover:shadow-soft sm:p-7"
                    >
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-oak-700 text-white shadow-[0_10px_24px_-12px_rgba(11,96,53,0.9)]">
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                      <span className="flex-1">
                        <span className="block text-[0.72rem] font-bold uppercase tracking-wider text-ink-muted">
                          {label}
                        </span>
                        <span className="mt-1 block font-display text-[1.2rem] font-semibold text-oak-950">
                          {value}
                        </span>
                        <span className="mt-1 block text-[0.85rem] text-ink-muted">{note}</span>
                      </span>
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-oak-600 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                    </a>
                  </RevealItem>
                ))}
              </RevealGroup>

              <Reveal>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-4xl border border-oak-900/8 bg-white p-7">
                    <MapPin className="h-5 w-5 text-oak-600" aria-hidden />
                    <h2 className="mt-4 font-display text-[1.1rem] font-semibold text-oak-950">Where we are</h2>
                    <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-muted">{contact.address}</p>
                  </div>
                  <div className="rounded-4xl border border-oak-900/8 bg-white p-7">
                    <Clock className="h-5 w-5 text-oak-600" aria-hidden />
                    <h2 className="mt-4 font-display text-[1.1rem] font-semibold text-oak-950">When we reply</h2>
                    <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-muted">{contact.hours}</p>
                  </div>
                </div>
              </Reveal>

              <Reveal>
                <div className="mt-6 rounded-4xl border border-oak-900/8 bg-white p-7">
                  <h2 className="font-display text-[1.1rem] font-semibold text-oak-950">Find us online</h2>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {socials.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="rounded-full border border-oak-900/12 px-4 py-2 text-[0.85rem] font-medium text-ink-muted transition-colors hover:border-oak-600/45 hover:text-oak-800"
                      >
                        {social.handle}
                      </a>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              <div className="lg:sticky lg:top-32">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-lift">
                  <Image
                    src="/media/founder-closeup.jpg"
                    alt="An Oak Academy educator"
                    fill
                    sizes="(max-width: 1024px) 90vw, 40vw"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-oak-950/70 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-7">
                    <p className="font-display text-[1.3rem] font-semibold text-white">
                      &ldquo;Every child deserves to feel confident in their learning.&rdquo;
                    </p>
                    <p className="mt-2 text-sm text-oak-100/75">Oak Academy</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section tone="mint">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <Reveal>
              <SectionHeading
                eyebrow="Before you message"
                title={<>The four things parents ask first.</>}
              />
            </Reveal>
            <Reveal delay={0.1}>
              <Accordion items={quickFaqs.map(({ q, a }) => ({ q, a }))} />
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}
