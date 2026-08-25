import Image from "next/image";
import { Check } from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { whyTrustUs } from "@/lib/content";

export function WhyUs() {
  return (
    <Section tone="cream" className="grain">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                eyebrow="Why parents trust us"
                title={<>We don&rsquo;t just teach. We help children thrive.</>}
                lead="Parents trust us because we provide high-quality, personalised tutoring tailored to each child's unique learning needs — and because we tell them the truth about how it is going."
              />

              <div className="mt-10 overflow-hidden rounded-4xl shadow-lift">
                <div className="relative aspect-[5/4]">
                  <Image
                    src="/media/founder-desk.jpg"
                    alt="Foluso Omole working at her desk at Oak Academy"
                    fill
                    sizes="(max-width: 1024px) 90vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          <RevealGroup className="grid gap-4 sm:grid-cols-2">
            {whyTrustUs.map((item) => (
              <RevealItem key={item.title}>
                <article className="group h-full rounded-3xl border border-oak-900/8 bg-white p-7 shadow-soft transition-all duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-oak-600/25 hover:shadow-lift">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-oak-100 text-oak-700 transition-colors duration-500 group-hover:bg-oak-700 group-hover:text-white">
                    <Check className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-5 font-display text-[1.2rem] leading-snug font-semibold text-oak-950">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[0.93rem] leading-relaxed text-ink-muted">{item.body}</p>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Container>
    </Section>
  );
}
