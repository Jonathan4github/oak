import { Container, Section } from "@/components/ui/section";
import { Counter } from "@/components/ui/counter";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { stats } from "@/lib/content";

export function Stats() {
  return (
    <Section tone="forest" className="py-16 sm:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(30,142,82,0.4),transparent_55%)]"
      />
      <Container className="relative">
        <RevealGroup className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {stats.map((stat) => (
            <RevealItem key={stat.label} className="text-center lg:text-left">
              <p className="font-display text-[2.8rem] leading-none font-semibold text-gold-300 sm:text-[3.4rem]">
                <Counter to={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-3 text-sm font-semibold text-white">{stat.label}</p>
              <p className="mt-1.5 text-[0.8rem] leading-snug text-oak-100/60">{stat.note}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
