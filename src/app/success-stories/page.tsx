import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Quote, Star } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { VideoPlayer } from "@/components/ui/video-player";
import { ProofWall } from "@/components/home/proof-wall";
import { Stats } from "@/components/home/stats";
import { successStories, testimonials, videos } from "@/lib/content";
import { cta } from "@/lib/site";

export const metadata: Metadata = {
  title: "Success Stories",
  description:
    "Parent reviews, before-and-after stories, video testimonials and learner achievements from Oak Academy families in Nigeria, the UK and the US.",
  alternates: { canonical: "/success-stories" },
};

export default function SuccessStoriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Success stories"
        breadcrumbs={[{ label: "Success Stories" }]}
        title={<>The proof is in what changes at home.</>}
        lead="Not test scores in isolation — a child who reads without being asked, who stands up at career day, who stops calling themselves the slow one."
      >
        <ButtonLink href={cta.experience.href} size="lg">
          Start your own story
          <ArrowUpRight className="h-4 w-4" />
        </ButtonLink>
      </PageHeader>

      {/* Before & after */}
      <Section tone="white" className="pt-4 sm:pt-6">
        <Container>
          <SectionHeading
            eyebrow="Before & after"
            title={<>Three children, three very different starting points.</>}
            lead="Names are used with permission. Details have been kept deliberately specific — vague success stories help nobody."
          />

          <RevealGroup className="mt-14 space-y-5">
            {successStories.map((story) => (
              <RevealItem key={story.name}>
                <article className="overflow-hidden rounded-4xl border border-oak-900/8 bg-cream shadow-soft">
                  <div className="grid gap-px bg-oak-900/8 md:grid-cols-[0.8fr_1.1fr_1.1fr]">
                    <div className="bg-oak-950 p-8 text-white">
                      <p className="font-display text-[1.7rem] leading-tight font-semibold">{story.name}</p>
                      <p className="mt-2 text-sm text-oak-100/70">{story.age}</p>
                      <span className="mt-5 inline-block rounded-full bg-white/10 px-3.5 py-1.5 text-[0.72rem] font-semibold uppercase tracking-wider text-gold-300">
                        {story.programme}
                      </span>
                      <p className="mt-6 text-[0.8rem] text-oak-100/50">Change seen within {story.window.toLowerCase()}</p>
                    </div>
                    <div className="bg-white p-8">
                      <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-ink-muted">Before</p>
                      <p className="mt-3 text-pretty-body leading-relaxed text-ink-muted">{story.before}</p>
                    </div>
                    <div className="bg-white p-8">
                      <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-oak-600">After</p>
                      <p className="mt-3 text-pretty-body leading-relaxed text-oak-950">{story.after}</p>
                    </div>
                  </div>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <Stats />

      {/* Video testimonials */}
      <Section tone="white">
        <Container>
          <SectionHeading
            eyebrow="Video testimonials"
            title={<>Hear it in their own words.</>}
            lead="Videos load only when you press play."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {videos.map((video, i) => (
              <Reveal key={video.src} delay={i * 0.08}>
                <VideoPlayer
                  src={video.src}
                  poster={video.poster}
                  title={video.title}
                  caption={video.caption}
                  aspect="aspect-[4/5]"
                />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Full testimonial grid */}
      <Section tone="mint">
        <Container>
          <SectionHeading
            eyebrow="Parent reviews"
            title={<>What parents tell us, unprompted.</>}
          />
          <RevealGroup className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <RevealItem key={testimonial.quote.slice(0, 30)}>
                <figure className="flex h-full flex-col justify-between rounded-4xl border border-oak-900/8 bg-white p-7 shadow-soft">
                  <div>
                    <Quote className="h-7 w-7 text-gold-400" aria-hidden />
                    <blockquote className="mt-5 text-pretty-body leading-relaxed text-ink">
                      &ldquo;{testimonial.quote}&rdquo;
                    </blockquote>
                  </div>
                  <figcaption className="mt-7 border-t border-oak-900/8 pt-5">
                    <div className="mb-2 flex gap-0.5" aria-label="Five out of five">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-gold-400 text-gold-400" aria-hidden />
                      ))}
                    </div>
                    <p className="font-display font-semibold text-oak-950">{testimonial.author}</p>
                    <p className="mt-0.5 text-[0.82rem] text-ink-muted">{testimonial.role}</p>
                  </figcaption>
                </figure>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <ProofWall />

      <Section tone="white" className="py-16 sm:py-20">
        <Container>
          <Reveal>
            <div className="rounded-5xl border border-oak-900/10 bg-cream p-8 text-center sm:p-14">
              <h2 className="mx-auto max-w-2xl font-display text-balance-tight text-[1.9rem] leading-tight font-semibold text-oak-950 sm:text-[2.4rem]">
                Your child&rsquo;s story starts with one free session.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-pretty-body leading-relaxed text-ink-muted">
                {cta.experience.sub}
              </p>
              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <ButtonLink href={cta.experience.href} size="lg">
                  Book a Free Oak Experience
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </ButtonLink>
                <ButtonLink href="/services" variant="outline" size="lg">
                  Browse our programmes
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
