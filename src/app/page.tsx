import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { SubjectRail } from "@/components/home/subject-rail";
import { CtaCards } from "@/components/home/cta-cards";
import { Stats } from "@/components/home/stats";
import { WhyUs } from "@/components/home/why-us";
import { ServicesPreview } from "@/components/home/services-preview";
import { Process } from "@/components/home/process";
import { FounderStrip } from "@/components/home/founder-strip";
import { VideoIntro } from "@/components/home/video-intro";
import { Testimonials } from "@/components/home/testimonials";
import { ProofWall } from "@/components/home/proof-wall";
import { BlogPreview } from "@/components/home/blog-preview";
import { FaqPreview } from "@/components/home/faq-preview";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `${site.name} — ${site.headline}`,
  description: site.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <SubjectRail />
      <CtaCards />
      <Stats />
      <WhyUs />
      <ServicesPreview />
      <Process />
      <FounderStrip />
      <VideoIntro />
      <Testimonials />
      <ProofWall />
      <BlogPreview />
      <FaqPreview />
    </>
  );
}
