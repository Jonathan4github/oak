"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Star, ShieldCheck, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/section";
import { RevealWords } from "@/components/ui/reveal";
import { cta, site } from "@/lib/site";

const trustPoints = [
  { icon: ShieldCheck, label: "Vetted, certified tutors" },
  { icon: Sparkles, label: "Pre-K to Grade 12" },
  { icon: Star, label: "Matched within 48 hours" },
];

export function Hero() {
  const reduced = useReducedMotion();
  const fade = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <section className="grain relative isolate overflow-hidden bg-cream pb-20 pt-32 sm:pb-28 sm:pt-40">
      {/* Ambient brand wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-oak-200/40 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-40 h-[30rem] w-[30rem] rounded-full bg-gold-200/40 blur-[120px]"
      />

      <Container className="relative z-10">
        <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          {/* ---------- Copy ---------- */}
          <div>
            <motion.div {...fade(0)}>
              <span className="inline-flex items-center gap-2 rounded-full border border-oak-700/15 bg-white/80 px-4 py-1.5 text-[0.72rem] font-bold uppercase tracking-[0.18em] text-oak-700 backdrop-blur">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-oak-500 opacity-70" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-oak-600" />
                </span>
                {site.tagline}
              </span>
            </motion.div>

            <h1 className="mt-7 font-display text-balance-tight text-[2.7rem] leading-[1.03] font-semibold text-oak-950 sm:text-[3.6rem] lg:text-[4.1rem]">
              <RevealWords text="Empowering minds," delay={0.1} />
              <br className="hidden sm:block" />{" "}
              <span className="relative inline-block">
                <RevealWords text="shaping futures." delay={0.32} />
                <motion.svg
                  aria-hidden
                  viewBox="0 0 300 14"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1 left-0 h-3 w-full text-gold-400"
                  initial={reduced ? undefined : { opacity: 0 }}
                  animate={reduced ? undefined : { opacity: 1 }}
                  transition={{ delay: 0.9, duration: 0.4 }}
                >
                  <motion.path
                    d="M2 9C58 3 128 2 186 5c40 2 78 4 112 3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                    initial={reduced ? undefined : { pathLength: 0 }}
                    animate={reduced ? undefined : { pathLength: 1 }}
                    transition={{ delay: 0.9, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  />
                </motion.svg>
              </span>
            </h1>

            <motion.p
              {...fade(0.5)}
              className="mt-8 max-w-xl text-pretty-body text-[1.08rem] leading-relaxed text-ink-muted sm:text-[1.15rem]"
            >
              {site.description}
            </motion.p>

            <motion.div {...fade(0.62)} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={cta.consultation.href} size="lg">
                {cta.consultation.label}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </ButtonLink>
              <ButtonLink href={cta.experience.href} variant="gold" size="lg">
                Book a Free Oak Experience
              </ButtonLink>
            </motion.div>

            <motion.p {...fade(0.68)} className="mt-5">
              <Link
                href={cta.tutor.href}
                className="group inline-flex items-center gap-2 text-[0.95rem] font-semibold text-oak-800 underline decoration-oak-400 decoration-2 underline-offset-[6px] transition-colors hover:text-oak-600"
              >
                Or find a tutor directly
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </motion.p>

            <motion.ul {...fade(0.74)} className="mt-10 flex flex-wrap gap-x-7 gap-y-3">
              {trustPoints.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2 text-sm font-medium text-ink-muted">
                  <Icon className="h-4 w-4 text-oak-600" aria-hidden />
                  {label}
                </li>
              ))}
            </motion.ul>
          </div>

          {/* ---------- Image composition ---------- */}
          <motion.div
            {...(reduced
              ? {}
              : {
                  initial: { opacity: 0, scale: 0.96 },
                  animate: { opacity: 1, scale: 1 },
                  transition: { duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] as const },
                })}
            className="relative mx-auto w-full max-w-[30rem] lg:max-w-none"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-oak-100 shadow-lift">
              <Image
                src="/media/founder-portrait.jpg"
                alt="Foluso Omole, Founder of Oak Academy"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 44vw"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-oak-950/55 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 sm:pr-44 lg:pr-48">
                <p className="font-display text-xl font-semibold text-white">Foluso Omole</p>
                <p className="mt-1 text-sm text-oak-100/85">Founder · Educational Consultant · Reading Strategist</p>
              </div>
            </div>

            {/* Secondary frame — a live lesson in progress */}
            <div className="absolute -bottom-10 -right-5 hidden w-44 overflow-hidden rounded-3xl border-4 border-cream shadow-lift sm:block lg:-right-10 lg:w-52">
              <div className="relative aspect-[3/4]">
                <Image
                  src="/media/tutor-online.jpg"
                  alt="An Oak Academy tutor delivering a live online lesson"
                  fill
                  sizes="13rem"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Floating proof chip */}
            <motion.div
              {...(reduced
                ? {}
                : {
                    initial: { opacity: 0, x: 16 },
                    animate: { opacity: 1, x: 0 },
                    transition: { duration: 0.8, delay: 0.95, ease: [0.16, 1, 0.3, 1] as const },
                  })}
              className="absolute -left-4 top-8 w-56 rounded-2xl border border-oak-900/8 bg-white/95 p-4 shadow-lift backdrop-blur sm:-left-8 lg:-left-12"
            >
              <div className="flex gap-0.5" aria-label="Five out of five">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-gold-400 text-gold-400" aria-hidden />
                ))}
              </div>
              <p className="mt-2.5 text-[0.83rem] leading-snug text-ink">
                &ldquo;Her teacher commented that her reading has greatly improved.&rdquo;
              </p>
              <p className="mt-2 text-[0.72rem] font-semibold uppercase tracking-wider text-oak-600">
                Parent, Reading Intervention
              </p>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
