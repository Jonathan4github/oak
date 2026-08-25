import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Container, Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { posts, founder } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { cta, site } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return { title: "Article not found" };

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      authors: [founder.name],
    },
  };
}

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Person", name: founder.name },
    publisher: { "@type": "Organization", name: site.legalName },
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <PageHeader
        eyebrow={post.category}
        breadcrumbs={[{ label: "Blog", href: "/blog" }, { label: post.title }]}
        title={post.title}
        lead={post.excerpt}
      >
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.85rem] text-ink-muted">
          <span className="font-medium text-oak-800">{founder.name}</span>
          <span aria-hidden className="h-1 w-1 rounded-full bg-oak-300" />
          <span>{formatDate(post.date)}</span>
          <span aria-hidden className="h-1 w-1 rounded-full bg-oak-300" />
          <span>{post.readingTime}</span>
        </div>
      </PageHeader>

      <Section tone="white" className="pt-4 sm:pt-6">
        <Container className="max-w-[46rem]">
          <Reveal>
            <article className="space-y-6">
              {post.body.map((paragraph, i) => (
                <p
                  key={paragraph.slice(0, 40)}
                  className={
                    i === 0
                      ? "text-pretty-body text-[1.18rem] leading-relaxed text-oak-950"
                      : "text-pretty-body text-[1.05rem] leading-relaxed text-ink-muted"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </article>
          </Reveal>

          <Reveal>
            <aside className="mt-16 rounded-4xl bg-oak-950 p-8 text-white shadow-lift sm:p-10">
              <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-gold-300">
                Written by
              </p>
              <h2 className="mt-4 font-display text-[1.5rem] font-semibold">{founder.name}</h2>
              <p className="mt-1.5 text-[0.9rem] text-oak-100/70">{founder.role}</p>
              <p className="mt-5 text-pretty-body leading-relaxed text-oak-100/75">
                TESOL-certified educator, licensed teacher with the TRCN, Microsoft Innovative Educator Expert, and
                Reading Strategist with over fifteen years supporting children, parents, teachers and schools.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href={cta.consultation.href} variant="gold">
                  Book a Free Consultation
                </ButtonLink>
                <ButtonLink
                  href="/about"
                  className="border border-white/25 bg-transparent text-white hover:bg-white/10"
                >
                  More about Oak Academy
                </ButtonLink>
              </div>
            </aside>
          </Reveal>
        </Container>
      </Section>

      <Section tone="cream" className="grain">
        <Container>
          <h2 className="font-display text-[1.7rem] font-semibold text-oak-950 sm:text-[2.1rem]">Keep reading</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {more.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="group flex h-full flex-col rounded-4xl border border-oak-900/8 bg-white p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift"
              >
                <span className="w-fit rounded-full bg-oak-100 px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-oak-700">
                  {item.category}
                </span>
                <h3 className="mt-5 font-display text-[1.3rem] leading-snug font-semibold text-oak-950">
                  {item.title}
                </h3>
                <p className="mt-3 flex-1 text-[0.92rem] leading-relaxed text-ink-muted">{item.excerpt}</p>
                <ArrowUpRight className="mt-6 h-4 w-4 text-oak-600 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
