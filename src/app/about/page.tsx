import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck, Compass, Eye, Heart, ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Container, Section, SectionHeading, Eyebrow } from "@/components/ui/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Stats } from "@/components/home/stats";
import { founder, values, whyTrustUs } from "@/lib/content";
import { cta, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Oak Academy",
  description:
    "Oak Academy Tutors is a premium online tutoring service helping children from Pre-K to Grade 12 excel academically and grow in confidence through personalised, learner-centred support.",
  alternates: { canonical: "/about" },
};

const pillars = [
  {
    icon: Eye,
    label: "Our Vision",
    body: "To become Africa's most trusted personalised tutoring brand.",
  },
  {
    icon: Compass,
    label: "Our Mission",
    body: "To raise confident, competent and creative learners by combining personalised instruction, technology, and a nurturing learning environment.",
  },
  {
    icon: Heart,
    label: "Our Philosophy",
    body: "Teach the child in front of you. Assess before you instruct, protect confidence while you stretch it, and make it safe to be wrong on the way to being right.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Oak Academy"
        breadcrumbs={[{ label: "About" }]}
        title={<>A premium tutoring academy built around one child at a time.</>}
        lead="Oak Academy Tutors is a premium online tutoring service dedicated to helping children excel academically and grow in confidence through personalised learning. We provide one-on-one virtual lessons for learners from Pre-K to Grade 12, ensuring every child gets the support they deserve."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={cta.consultation.href} size="lg">
            Book a Free Consultation
            <ArrowUpRight className="h-4 w-4" />
          </ButtonLink>
          <ButtonLink href="/services" variant="outline" size="lg">
            See what we teach
          </ButtonLink>
        </div>
      </PageHeader>

      {/* ---------------- Our story ---------------- */}
      <Section tone="white">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
            <Reveal>
              <Eyebrow>Our story</Eyebrow>
              <h2 className="mt-5 font-display text-balance-tight text-[2.1rem] leading-[1.1] font-semibold text-oak-950 sm:text-[2.7rem]">
                It started with children who had been quietly written off.
              </h2>
              <div className="mt-8 space-y-5 text-pretty-body leading-relaxed text-ink-muted">
                <p>
                  Oak Academy grew out of fifteen years of classroom and literacy work, and out of a pattern our
                  founder kept meeting: bright, curious children who had decided, somewhere along the way, that they
                  were the slow one. Not because anyone told them so — but because nobody had found the specific gap
                  that was making everything harder than it needed to be.
                </p>
                <p>
                  School classrooms are not designed to find that gap. With thirty children and a syllabus to finish,
                  even excellent teachers cannot stop and diagnose one child&rsquo;s decoding breakdown. So the gap
                  travels with the child, year after year, quietly compounding.
                </p>
                <p>
                  We built Oak Academy to do the thing a classroom cannot: start with the individual child. Assess
                  first. Find the actual gap — which is very often not the one the parent came in worried about.
                  Write a plan. Match a professional tutor who fits not just the subject but the personality. Then
                  stay, consistently, until the child is not only performing better but believes something different
                  about themselves.
                </p>
                <p>
                  Today that work reaches families across Nigeria, the United Kingdom and the United States, and
                  extends into teacher training, school consultancy, and the Funstories Reading &amp; Writing Club.
                  The scale has changed. The starting point has not.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="grid gap-4">
                <div className="relative aspect-[4/3] overflow-hidden rounded-4xl shadow-lift">
                  <Image
                    src="/media/event-akada.jpg"
                    alt="Oak Academy at the Akada Children's Book Festival"
                    fill
                    sizes="(max-width: 1024px) 90vw, 38vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative aspect-square overflow-hidden rounded-3xl shadow-soft">
                    <Image
                      src="/media/founder-bootcamp.jpg"
                      alt="Funstories Writing Bootcamp"
                      fill
                      sizes="20vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="relative aspect-square overflow-hidden rounded-3xl shadow-soft">
                    <Image
                      src="/media/founder-tee.jpg"
                      alt="Oak Academy team celebrating"
                      fill
                      sizes="20vw"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ---------------- Vision / Mission / Philosophy ---------------- */}
      <Section tone="mint">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="What guides us"
            title={<>Where we are going, and how we intend to get there.</>}
          />
          <RevealGroup className="mt-14 grid gap-5 lg:grid-cols-3">
            {pillars.map(({ icon: Icon, label, body }) => (
              <RevealItem key={label}>
                <article className="h-full rounded-4xl border border-oak-900/8 bg-white p-8 shadow-soft">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-oak-700 text-white shadow-[0_10px_24px_-10px_rgba(11,96,53,0.8)]">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-6 font-display text-[1.35rem] font-semibold text-oak-950">{label}</h3>
                  <p className="mt-3 text-pretty-body leading-relaxed text-ink-muted">{body}</p>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* ---------------- Core values ---------------- */}
      <Section tone="white">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            <Reveal>
              <SectionHeading
                eyebrow="Our core values"
                title={<>Three words we are willing to be judged on.</>}
              />
            </Reveal>
            <RevealGroup className="grid gap-px overflow-hidden rounded-4xl bg-oak-900/10">
              {values.map((value, i) => (
                <RevealItem key={value.title}>
                  <div className="flex flex-col gap-4 bg-white p-8 sm:flex-row sm:gap-10">
                    <span className="font-display text-4xl font-semibold text-oak-200">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-[1.4rem] font-semibold text-oak-950">{value.title}</h3>
                      <p className="mt-2.5 max-w-xl text-pretty-body leading-relaxed text-ink-muted">{value.body}</p>
                    </div>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </Container>
      </Section>

      <Stats />

      {/* ---------------- Meet the founder ---------------- */}
      <Section tone="cream" className="grain">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <Reveal>
              <div className="lg:sticky lg:top-32">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-lift">
                  <Image
                    src="/media/founder-portrait.jpg"
                    alt={`${founder.name}, Founder of Oak Academy`}
                    fill
                    sizes="(max-width: 1024px) 90vw, 36vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="mt-6 rounded-3xl border border-oak-900/8 bg-white p-6 shadow-soft">
                  <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-oak-600">Credentials</p>
                  <ul className="mt-4 space-y-2.5">
                    {founder.credentials.map((credential) => (
                      <li key={credential} className="flex items-start gap-2.5 text-sm text-ink-muted">
                        <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-oak-600" aria-hidden />
                        {credential}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <Eyebrow>Meet the founder</Eyebrow>
              <h2 className="mt-5 font-display text-[2.4rem] leading-[1.05] font-semibold text-oak-950 sm:text-[3rem]">
                {founder.name}
              </h2>
              <p className="mt-3 font-medium text-oak-600">{founder.role}</p>

              <div className="mt-8 space-y-5 text-pretty-body leading-relaxed text-ink-muted">
                {founder.bio.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>

              <blockquote className="mt-10 rounded-4xl bg-oak-950 p-8 text-white shadow-lift sm:p-10">
                <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-gold-300">Her mission</p>
                <p className="mt-4 font-display text-[1.3rem] leading-relaxed sm:text-[1.5rem]">
                  &ldquo;{founder.mission}&rdquo;
                </p>
              </blockquote>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ---------------- Why parents trust us ---------------- */}
      <Section tone="white">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Why parents trust us"
            title={<>We don&rsquo;t just teach &mdash; we help children thrive.</>}
            lead="At Oak Academy we give children the support they need to succeed, and parents the peace of mind they truly deserve."
          />
          <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyTrustUs.map((item) => (
              <RevealItem key={item.title}>
                <article className="h-full rounded-3xl border border-oak-900/8 bg-cream p-7 transition-all duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-soft">
                  <h3 className="font-display text-[1.15rem] leading-snug font-semibold text-oak-950">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[0.93rem] leading-relaxed text-ink-muted">{item.body}</p>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal>
            <p className="mx-auto mt-16 max-w-2xl text-center font-display text-[1.35rem] leading-relaxed text-oak-800 sm:text-[1.55rem]">
              &ldquo;{site.headline}&rdquo; is not a slogan we wrote for a website. It is the brief we give every
              tutor before they meet your child.
            </p>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
