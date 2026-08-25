import { ArrowRight } from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { Accordion } from "@/components/ui/accordion";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { faqs } from "@/lib/content";
import { waLink } from "@/lib/site";

export function FaqPreview() {
  const featured = [0, 1, 3, 8, 14, 15].map((i) => faqs[i]).filter(Boolean);

  return (
    <Section tone="cream" className="grain">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                eyebrow="Frequently asked"
                title={<>The questions parents actually ask us.</>}
                lead="And if yours isn't here, message us on WhatsApp — a real person answers."
              />
              <div className="mt-9 flex flex-col gap-3 sm:flex-row lg:flex-col">
                <ButtonLink href="/faq" variant="outline">
                  See all 17 questions
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </ButtonLink>
                <ButtonLink
                  href={waLink("Hello Oak Academy, I have a question about tutoring for my child.")}
                  variant="ghost"
                  target="_blank"
                >
                  Ask on WhatsApp
                </ButtonLink>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <Accordion items={featured.map(({ q, a }) => ({ q, a }))} />
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
