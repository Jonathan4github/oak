import { Quote, Star } from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { testimonials } from "@/lib/content";

function TestimonialCard({ quote, author, role }: (typeof testimonials)[number]) {
  return (
    <figure className="flex w-[21rem] shrink-0 flex-col justify-between rounded-4xl border border-oak-900/8 bg-white p-7 shadow-soft sm:w-[24rem]">
      <div>
        <Quote className="h-7 w-7 text-gold-400" aria-hidden />
        <blockquote className="mt-5 text-pretty-body text-[0.98rem] leading-relaxed text-ink">
          &ldquo;{quote}&rdquo;
        </blockquote>
      </div>
      <figcaption className="mt-7 border-t border-oak-900/8 pt-5">
        <div className="mb-2 flex gap-0.5" aria-label="Five out of five">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-3.5 w-3.5 fill-gold-400 text-gold-400" aria-hidden />
          ))}
        </div>
        <p className="font-display text-[0.98rem] font-semibold text-oak-950">{author}</p>
        <p className="mt-0.5 text-[0.82rem] text-ink-muted">{role}</p>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  const loop = [...testimonials, ...testimonials];

  return (
    <Section tone="mint" className="overflow-hidden">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Parent testimonials"
          title={<>The words we are proudest of are theirs.</>}
          lead="Unedited messages from parents whose children learn with us — in Nigeria, the United Kingdom and the United States."
        />
      </Container>

      <div className="marquee-paused relative mt-14">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-oak-50 to-transparent sm:w-32"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-oak-50 to-transparent sm:w-32"
        />
        <div className="flex w-max animate-marquee gap-5" style={{ ["--marquee-duration" as string]: "70s" }}>
          {loop.map((testimonial, i) => (
            <TestimonialCard key={`${testimonial.author}-${i}`} {...testimonial} />
          ))}
        </div>
      </div>

      <Container>
        <Reveal>
          <p className="mt-12 text-center text-sm text-ink-muted">
            Scroll paused? Hover any card to hold it still.
          </p>
        </Reveal>
      </Container>
    </Section>
  );
}
