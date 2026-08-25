import Link from "next/link";
import { Mail, Phone, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { OakLogo } from "@/components/logo";
import { Container } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { contact, cta, site, socials } from "@/lib/site";
import { services } from "@/lib/content";

const columns = [
  {
    title: "Explore",
    links: [
      { label: "About Oak Academy", href: "/about" },
      { label: "Our Services", href: "/services" },
      { label: "Success Stories", href: "/success-stories" },
      { label: "Blog & Resources", href: "/blog" },
      { label: "Frequently Asked Questions", href: "/faq" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Popular programmes",
    links: services.slice(0, 6).map((s) => ({ label: s.title, href: `/services/${s.slug}` })),
  },
];

export function SiteFooter() {
  return (
    <footer className="relative isolate overflow-hidden bg-oak-950 text-oak-100">
      {/* Closing call to action, seated on top of the footer proper. */}
      <Container className="relative z-10 pt-20 sm:pt-28">
        <div className="relative overflow-hidden rounded-5xl bg-gradient-to-br from-oak-700 via-oak-800 to-oak-900 px-7 py-14 shadow-glow sm:px-14 sm:py-20">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold-400/20 blur-3xl"
            aria-hidden
          />
          <div className="relative max-w-2xl">
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.24em] text-gold-300">Start today</p>
            <h2 className="mt-5 font-display text-balance-tight text-[2.1rem] leading-[1.08] font-semibold text-white sm:text-[3rem]">
              One free session is all it takes to see the difference.
            </h2>
            <p className="mt-5 max-w-xl text-pretty-body leading-relaxed text-oak-100/80">
              {cta.experience.sub} Tell us about your child and we will match them with the right tutor — usually
              within 48 hours.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={cta.experience.href} variant="gold" size="lg">
                Book a Free Oak Experience
                <ArrowUpRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink
                href="/contact"
                size="lg"
                className="border border-white/25 bg-transparent text-white hover:bg-white/10"
              >
                Talk to us first
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>

      <Container className="relative z-10 pb-12 pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <OakLogo tone="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-oak-100/70">
              {site.description}
            </p>
            <p className="mt-6 font-display text-lg text-gold-300">{site.tagline}</p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-[0.7rem] font-bold uppercase tracking-[0.24em] text-gold-300">{col.title}</h3>
              <ul className="mt-6 space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-oak-100/70 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-[0.7rem] font-bold uppercase tracking-[0.24em] text-gold-300">Get in touch</h3>
            <ul className="mt-6 space-y-4 text-sm text-oak-100/75">
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-oak-300" aria-hidden />
                <span className="flex flex-col">
                  <a href={`https://wa.me/${contact.whatsapp}`} className="transition-colors hover:text-white">
                    {contact.whatsappDisplay} <span className="text-oak-300">(WhatsApp)</span>
                  </a>
                  <a href={`tel:${contact.phone}`} className="transition-colors hover:text-white">
                    {contact.phoneDisplay}
                  </a>
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-oak-300" aria-hidden />
                <a href={`mailto:${contact.email}`} className="transition-colors hover:text-white">
                  {contact.email}
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-oak-300" aria-hidden />
                <span>{contact.address}</span>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-oak-300" aria-hidden />
                <span>{contact.hours}</span>
              </li>
            </ul>

            <div className="mt-7 flex flex-wrap gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-medium text-oak-100/80 transition-colors hover:border-gold-300/60 hover:text-white"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-oak-100/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <p>Personalised online tutoring for learners from Pre-K to Grade 12.</p>
        </div>
      </Container>
    </footer>
  );
}
