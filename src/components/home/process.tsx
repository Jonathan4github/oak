import { Container, Section, SectionHeading } from "@/components/ui/section";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { process } from "@/lib/content";
import { cta } from "@/lib/site";
import { ArrowUpRight } from "lucide-react";

export function Process() {
  return (
    <Section tone="mint">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="How it works"
          title={<>Four steps from &ldquo;something isn&rsquo;t working&rdquo; to visible progress.</>}
          lead="No long forms, no sales calls dressed up as consultations. Most families are matched and learning within 48 hours."
        />

        <RevealGroup className="mt-16 grid gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
          {process.map((item, i) => (
            <RevealItem key={item.step} className="relative">
              {/* Connector line between steps on wide screens */}
              {i < process.length - 1 && (
                <span
                  aria-hidden
                  className="absolute left-[3.4rem] top-6 hidden h-px w-[calc(100%-2rem)] bg-gradient-to-r from-oak-400/50 to-transparent lg:block"
                />
              )}
              <span className="relative grid h-12 w-12 place-items-center rounded-full bg-oak-700 font-display text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(11,96,53,0.8)]">
                {item.step}
              </span>
              <h3 className="mt-6 font-display text-[1.25rem] leading-snug font-semibold text-oak-950">
                {item.title}
              </h3>
              <p className="mt-3 max-w-xs text-[0.93rem] leading-relaxed text-ink-muted">{item.body}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-16 flex justify-center">
          <ButtonLink href={cta.consultation.href} size="lg">
            Start with a free consultation
            <ArrowUpRight className="h-4 w-4" />
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
