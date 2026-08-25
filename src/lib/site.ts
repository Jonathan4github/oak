/**
 * Central site configuration.
 *
 * NOTE FOR THE OAK ACADEMY TEAM: every number, handle and phone line the
 * website displays is defined here. Edit this one file and the whole site
 * updates. Values marked PLACEHOLDER are estimates and should be replaced
 * with your real figures before launch.
 */

export const site = {
  name: "Oak Academy",
  legalName: "Oak Academy Tutors",
  tagline: "Africa's Top Tutoring Academy",
  headline: "Empowering minds, shaping futures",
  description:
    "Oak Academy helps busy and intentional parents raise confident, capable learners through personalised tutoring and professional academic support.",
  url: "https://oakacademytutors.com",
  locale: "en_NG",
} as const;

export const contact = {
  /** Bookings + parent enquiries land with the admin on WhatsApp. */
  whatsapp: "2347034048491",
  whatsappDisplay: "070 3404 8491",
  phone: "+2349014900514",
  phoneDisplay: "090 1490 0514",
  email: "oak.academy@gmail.com",
  address: "Lagos, Nigeria — serving families worldwide, online",
  hours: "Mon – Sat, 8:00am – 8:00pm WAT",
} as const;

export const socials = [
  { label: "Instagram", handle: "@Oaks_AcademyTutors", href: "https://instagram.com/Oaks_AcademyTutors" },
  { label: "Facebook", handle: "@Oakstutoring", href: "https://facebook.com/Oakstutoring" },
  { label: "WhatsApp", handle: contact.whatsappDisplay, href: `https://wa.me/${contact.whatsapp}` },
  { label: "Email", handle: contact.email, href: `mailto:${contact.email}` },
] as const;

/** Build a pre-filled WhatsApp link so parents never start from a blank chat. */
export function waLink(message: string) {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const cta = {
  consultation: {
    label: "Book a Free Consultation",
    sub: "Let's identify the gap and create a plan for progress.",
    href: "/book?intent=consultation",
  },
  experience: {
    label: "Book a Free Oak Experience",
    sub: "One free session. One personalised learning experience. See the difference.",
    href: "/book?intent=experience",
  },
  tutor: {
    label: "Find a Tutor",
    sub: "The right tutor. The right fit. The right support.",
    href: "/book?intent=tutor",
  },
} as const;

export const nav = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Success Stories", href: "/success-stories" },
  { label: "Blog", href: "/blog" },
  { label: "FAQs", href: "/faq" },
  { label: "Contact", href: "/contact" },
] as const;
