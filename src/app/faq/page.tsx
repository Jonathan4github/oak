import type { Metadata } from "next";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Container, Section } from "@/components/ui/section";
import { Accordion } from "@/components/ui/accordion";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { faqs } from "@/lib/content";
import { contact, cta, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "How we match tutors, what we teach, how sessions run, how progress is reported, and how quickly your child can start at Oak Academy.",
  alternates: { canonical: "/faq" },
};

const groups = ["Matching", "Who we teach", "Lessons", "Progress", "Getting started"];

export default function FaqPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <PageHeader
        eyebrow="Frequently asked questions"
        breadcrumbs={[{ label: "FAQs" }]}
        title={<>Everything parents ask us, answered plainly.</>}
        lead="Seventeen questions, grouped by what you are actually trying to work out. If yours is not here, a real person is on WhatsApp."
      />

      <Section tone="white" className="pt-4 sm:pt-6">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.32fr_0.68fr] lg:gap-16">
            <aside className="lg:sticky lg:top-32 lg:self-start">
              <Reveal>
                <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-oak-600">On this page</p>
                <nav className="mt-5">
                  <ul className="space-y-2.5">
                    {groups.map((group) => (
                      <li key={group}>
                        <a
                          href={`#${group.toLowerCase().replace(/\s+/g, "-")}`}
                          className="text-[0.95rem] text-ink-muted transition-colors hover:text-oak-700"
                        >
                          {group}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div className="mt-10 rounded-4xl bg-oak-950 p-7 text-white shadow-lift">
                  <h2 className="font-display text-[1.2rem] font-semibold">Still not sure?</h2>
                  <p className="mt-3 text-[0.9rem] leading-relaxed text-oak-100/75">
                    Ask us anything. No script, no sales pitch — just an honest answer about whether we can help.
                  </p>
                  <a
                    href={waLink("Hello Oak Academy, I have a question that isn't answered on your FAQ page.")}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.03]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden />
                    {contact.whatsappDisplay}
                  </a>
                </div>
              </Reveal>
            </aside>

            <div className="space-y-14">
              {groups.map((group) => {
                const items = faqs.filter((faq) => faq.group === group);
                if (!items.length) return null;
                return (
                  <Reveal key={group}>
                    <section id={group.toLowerCase().replace(/\s+/g, "-")} className="scroll-mt-32">
                      <h2 className="font-display text-[1.7rem] font-semibold text-oak-950 sm:text-[2rem]">
                        {group}
                      </h2>
                      <Accordion className="mt-6" items={items.map(({ q, a }) => ({ q, a }))} />
                    </section>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="mint" className="py-16 sm:py-20">
        <Container>
          <Reveal>
            <div className="text-center">
              <h2 className="mx-auto max-w-2xl font-display text-balance-tight text-[1.9rem] leading-tight font-semibold text-oak-950 sm:text-[2.4rem]">
                The fastest way to get a real answer is a free consultation.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-pretty-body leading-relaxed text-ink-muted">
                {cta.consultation.sub}
              </p>
              <ButtonLink href={cta.consultation.href} size="lg" className="mt-9">
                Book a Free Consultation
                <ArrowUpRight className="h-4 w-4" />
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
