import type { Metadata } from "next";
import { Suspense } from "react";
import { CalendarCheck, MessageCircle, ShieldCheck, Timer } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Container, Section } from "@/components/ui/section";
import { BookingForm } from "@/components/booking-form";
import { Reveal } from "@/components/ui/reveal";
import { contact, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a Tutor",
  description:
    "Complete our short matching questionnaire and we will pair your child with the right Oak Academy tutor — usually within 48 hours.",
  alternates: { canonical: "/book" },
};

const reassurance = [
  { icon: Timer, title: "Four short steps", body: "Around three minutes. You can change anything before you submit." },
  { icon: CalendarCheck, title: "Matched in 48 hours", body: "Our admin team reviews every enquiry personally." },
  { icon: ShieldCheck, title: "No obligation", body: "The consultation and your first Oak Experience session are free." },
];

export default function BookPage() {
  return (
    <>
      <PageHeader
        eyebrow="Book a tutor"
        breadcrumbs={[{ label: "Book a Tutor" }]}
        title={<>Tell us about your child.</>}
        lead="This questionnaire is how we find the real gap — the one that is often not the one you came in worried about. Every answer shapes the tutor we match and the plan we write."
      />

      <Section tone="cream" className="grain pt-4 sm:pt-6">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-14">
            <Suspense
              fallback={
                <div className="h-[36rem] animate-pulse rounded-5xl border border-oak-900/8 bg-white/60" />
              }
            >
              <BookingForm />
            </Suspense>

            <aside className="lg:sticky lg:top-32 lg:self-start">
              <Reveal>
                <div className="space-y-3">
                  {reassurance.map(({ icon: Icon, title, body }) => (
                    <div
                      key={title}
                      className="flex gap-4 rounded-3xl border border-oak-900/8 bg-white p-6 shadow-soft"
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-oak-100 text-oak-700">
                        <Icon className="h-4.5 w-4.5" aria-hidden />
                      </span>
                      <div>
                        <h2 className="font-display text-[1.05rem] font-semibold text-oak-950">{title}</h2>
                        <p className="mt-1.5 text-[0.88rem] leading-relaxed text-ink-muted">{body}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-4xl bg-oak-950 p-7 text-white shadow-lift">
                  <h2 className="font-display text-[1.2rem] font-semibold">Prefer to just talk?</h2>
                  <p className="mt-3 text-[0.9rem] leading-relaxed text-oak-100/75">
                    Skip the form entirely. Message our admin directly and we will take it from there.
                  </p>
                  <a
                    href={waLink("Hello Oak Academy, I'd like to book tutoring for my child.")}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.03]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden />
                    {contact.whatsappDisplay}
                  </a>
                  <p className="mt-5 text-[0.8rem] text-oak-100/50">{contact.hours}</p>
                </div>
              </Reveal>
            </aside>
          </div>
        </Container>
      </Section>
    </>
  );
}
