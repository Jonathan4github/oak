import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { posts } from "@/lib/content";
import { formatDate } from "@/lib/format";

export function BlogPreview() {
  return (
    <Section tone="white">
      <Container>
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Blog & resources"
            title={<>Written for the parent, not the algorithm.</>}
            lead="Practical guidance from fifteen years of classrooms, reading rooms and difficult parent conversations."
          />
          <Reveal delay={0.1}>
            <ButtonLink href="/blog" variant="outline" className="shrink-0">
              All articles
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </ButtonLink>
          </Reveal>
        </div>

        <RevealGroup className="mt-14 grid gap-5 md:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <RevealItem key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col rounded-4xl border border-oak-900/8 bg-cream p-7 transition-all duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1.5 hover:border-oak-600/25 hover:bg-white hover:shadow-lift"
              >
                <div className="flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-wider">
                  <span className="rounded-full bg-oak-100 px-3 py-1 text-oak-700">{post.category}</span>
                  <span className="text-ink-muted">{post.readingTime}</span>
                </div>
                <h3 className="mt-5 flex-1 font-display text-[1.35rem] leading-snug font-semibold text-oak-950">
                  {post.title}
                </h3>
                <p className="mt-3 text-[0.92rem] leading-relaxed text-ink-muted">{post.excerpt}</p>
                <span className="mt-6 flex items-center justify-between border-t border-oak-900/8 pt-5 text-[0.82rem] text-ink-muted">
                  {formatDate(post.date)}
                  <ArrowUpRight className="h-4 w-4 text-oak-600 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                </span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
