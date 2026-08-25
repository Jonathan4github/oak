import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { OakMark } from "@/components/logo";

export default function NotFound() {
  return (
    <div className="grain relative isolate grid min-h-[80vh] place-items-center bg-cream py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-oak-200/40 blur-[110px]"
      />
      <Container className="relative text-center">
        <OakMark className="mx-auto h-16 w-auto text-oak-700" />
        <p className="mt-8 font-display text-[4rem] leading-none font-semibold text-oak-200">404</p>
        <h1 className="mt-4 font-display text-[2rem] leading-tight font-semibold text-oak-950 sm:text-[2.6rem]">
          This page has wandered off.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-pretty-body leading-relaxed text-ink-muted">
          The link may be old, or the page may have moved. Let&rsquo;s get you back to something useful.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/" size="lg">
            Back to home
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </ButtonLink>
          <ButtonLink href="/services" variant="outline" size="lg">
            Browse our services
          </ButtonLink>
        </div>
      </Container>
    </div>
  );
}
