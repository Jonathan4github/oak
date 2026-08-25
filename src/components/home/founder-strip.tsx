import Image from "next/image";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { Container, Section, Eyebrow } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { founder } from "@/lib/content";

export function FounderStrip() {
  return (
    <Section tone="forest" className="overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-0 h-[30rem] w-[30rem] rounded-full bg-oak-700/40 blur-[120px]"
      />
      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <div className="relative mx-auto w-full max-w-sm">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-lift">
                <Image
                  src="/media/founder-studio.jpg"
                  alt={`${founder.name}, Founder of Oak Academy`}
                  fill
                  sizes="(max-width: 1024px) 80vw, 30vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -right-4 rounded-2xl bg-gold-400 px-5 py-4 text-oak-950 shadow-lift">
                <p className="font-display text-2xl leading-none font-semibold">15+</p>
                <p className="mt-1 text-[0.7rem] font-bold uppercase tracking-wider">Years in education</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <Eyebrow tone="light">Meet the founder</Eyebrow>
            <h2 className="mt-5 font-display text-balance-tight text-[2.1rem] leading-[1.1] font-semibold text-white sm:text-[2.9rem]">
              {founder.name}
            </h2>
            <p className="mt-2 text-[0.95rem] font-medium text-gold-300">{founder.role}</p>

            <p className="mt-7 text-pretty-body leading-relaxed text-oak-100/80">{founder.bio[0]}</p>
            <p className="mt-4 text-pretty-body leading-relaxed text-oak-100/80">{founder.bio[1]}</p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {founder.credentials.map((credential) => (
                <li key={credential} className="flex items-start gap-2.5 text-sm text-oak-100/80">
                  <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden />
                  {credential}
                </li>
              ))}
            </ul>

            <blockquote className="mt-9 border-l-2 border-gold-400/60 pl-5">
              <p className="font-display text-[1.15rem] leading-relaxed text-white italic">
                &ldquo;{founder.mission}&rdquo;
              </p>
            </blockquote>

            <ButtonLink href="/about" variant="light" className="mt-9">
              Read our full story
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </ButtonLink>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
