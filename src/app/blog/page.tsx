import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Container, Section } from "@/components/ui/section";
import { RevealGroup, RevealItem, Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { posts } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { cta } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog & Resources",
  description:
    "Practical guidance for parents on literacy, confidence, exam preparation and supporting learning at home — from Oak Academy's educators.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const [lead, ...rest] = posts;

  return (
    <>
      <PageHeader
        eyebrow="Blog & resources"
        breadcrumbs={[{ label: "Blog" }]}
        title={<>Written for the parent, not the algorithm.</>}
        lead="Fifteen years of classrooms, reading rooms and difficult parent conversations, turned into things you can actually use this week."
      />

      <Section tone="white" className="pt-4 sm:pt-6">
        <Container>
          {/* Lead article */}
          <Reveal>
            <Link
              href={`/blog/${lead.slug}`}
              className="group grid gap-8 overflow-hidden rounded-5xl border border-oak-900/8 bg-oak-950 p-8 text-white shadow-lift transition-all duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1.5 sm:p-12 lg:grid-cols-[1.3fr_0.7fr] lg:items-end"
            >
              <div>
                <div className="flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-wider">
                  <span className="rounded-full bg-gold-400 px-3 py-1 text-oak-950">Latest</span>
                  <span className="text-oak-100/60">{lead.category}</span>
                  <span className="text-oak-100/60">{lead.readingTime}</span>
                </div>
                <h2 className="mt-6 max-w-2xl font-display text-balance-tight text-[2rem] leading-[1.1] font-semibold sm:text-[2.7rem]">
                  {lead.title}
                </h2>
                <p className="mt-5 max-w-xl text-pretty-body leading-relaxed text-oak-100/75">{lead.excerpt}</p>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-6 lg:justify-end lg:border-0 lg:pt-0">
                <span className="text-[0.82rem] text-oak-100/50">{formatDate(lead.date)}</span>
                <span className="inline-flex items-center gap-2 font-semibold text-gold-300">
                  Read article
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          </Reveal>

          {/* Remaining articles */}
          <RevealGroup className="mt-6 grid gap-5 md:grid-cols-3">
            {rest.map((post) => (
              <RevealItem key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col rounded-4xl border border-oak-900/8 bg-cream p-7 transition-all duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1.5 hover:border-oak-600/25 hover:bg-white hover:shadow-lift"
                >
                  <div className="flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-wider">
                    <span className="rounded-full bg-oak-100 px-3 py-1 text-oak-700">{post.category}</span>
                    <span className="text-ink-muted">{post.readingTime}</span>
                  </div>
                  <h2 className="mt-5 font-display text-[1.35rem] leading-snug font-semibold text-oak-950">
                    {post.title}
                  </h2>
                  <p className="mt-3 flex-1 text-[0.92rem] leading-relaxed text-ink-muted">{post.excerpt}</p>
                  <span className="mt-6 flex items-center justify-between border-t border-oak-900/8 pt-5 text-[0.82rem] text-ink-muted">
                    {formatDate(post.date)}
                    <ArrowUpRight className="h-4 w-4 text-oak-600 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                  </span>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal>
            <div className="mt-16 rounded-5xl border border-oak-900/10 bg-oak-50 p-8 text-center sm:p-12">
              <h2 className="font-display text-[1.6rem] font-semibold text-oak-950 sm:text-[2rem]">
                Reading something here that sounds like your child?
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-pretty-body leading-relaxed text-ink-muted">
                A free consultation costs you twenty minutes and tells you whether there is a real gap — or whether
                you can stop worrying.
              </p>
              <ButtonLink href={cta.consultation.href} size="lg" className="mt-8">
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
