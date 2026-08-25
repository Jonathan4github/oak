# Oak Academy — Website

A premium marketing site for **Oak Academy Tutors**, built with Next.js 16 (App Router),
React 19, TypeScript and Tailwind CSS v4.

Everything runs locally. No third-party form service, analytics vendor or external API is
used — the only outbound links are the ones a visitor clicks (WhatsApp, Instagram, Facebook).

---

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
npm run lint
```

Requires Node 20.9+.

---

## Where the content lives

You should rarely need to touch component code. Almost all copy is in two files:

| File | What it controls |
| --- | --- |
| `src/lib/site.ts` | Brand name, tagline, phone numbers, WhatsApp line, email, socials, nav, the three main calls to action |
| `src/lib/content.ts` | Services, subjects, exam boards, FAQs, testimonials, success stories, blog articles, statistics, founder bio |

**Before launch, replace the values marked `PLACEHOLDER`:**

- `stats` in `content.ts` — children supported, tutor count, years, retention. These are
  estimates and should be your real, defensible figures.
- `successStories` in `content.ts` — the structure is right, but confirm the details with
  each parent before publishing names.
- `posts` in `content.ts` — four full articles written in Oak Academy's voice. Keep, edit
  or replace them.
- `site.url` in `site.ts` — set this to the real domain so canonical URLs, the sitemap and
  social share cards point to the right place.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Homepage — hero, CTAs, stats, why parents trust us, services, process, founder, videos, testimonials, parent-message wall, blog, FAQs |
| `/about` | Our story, vision, mission, philosophy, core values, meet the founder, why parents trust us |
| `/services` | All 11 programmes, subjects, exam boards, curricula |
| `/services/[slug]` | A detail page per programme (11 pages, statically generated) |
| `/book` | The four-step matching questionnaire |
| `/success-stories` | Before-and-after stories, video testimonials, parent reviews, message wall |
| `/blog`, `/blog/[slug]` | Articles |
| `/faq` | All 17 questions, grouped, with FAQ structured data for Google |
| `/contact` | WhatsApp, phone, email, hours, socials |

## How bookings reach you

1. A parent completes the four-step questionnaire at `/book`.
2. `POST /api/enquiry` validates it and appends the enquiry to `.data/enquiries.jsonl`
   on the server. This file is gitignored — it contains parent contact details.
3. The parent is shown a confirmation with a **"Send my summary on WhatsApp"** button
   that opens a pre-filled message to the admin line (`contact.whatsapp` in `site.ts`,
   currently **070 3404 8491**).

To switch from the local file to email or a CRM later, replace the `persist()` function in
`src/app/api/enquiry/route.ts`. Nothing else needs to change.

Read the enquiries with:

```bash
cat .data/enquiries.jsonl | jq .
```

## Media

Photos, flyers and videos supplied by the Oak Academy team live in `public/media/`.
They were resized and re-encoded from the originals; nothing was uploaded anywhere.

- `public/media/*.jpg` — founder portraits, tutors, events, flyers
- `public/media/proof/*.jpg` — screenshots of real parent messages
- `public/media/video/*.mp4` — three videos, each with a generated poster frame

Videos use `preload="none"` and only download when a visitor presses play, which keeps the
homepage light on mobile data.

## Design system

- **Colours** — defined as Tailwind theme tokens in `src/app/globals.css`. The greens are
  drawn from the Oak Academy crest, the gold from the fruit on the tree.
- **Type** — Fraunces for display, Plus Jakarta Sans for body. Both self-hosted at build
  time via `next/font`, so no request ever goes to Google at runtime.
- **Logo** — `src/components/logo.tsx` redraws the crest as vector art, so it stays sharp
  from favicon to billboard. `variant="mono"` is the version for dark backgrounds.
- **Motion** — `src/components/ui/reveal.tsx`. Every animation is disabled automatically
  for visitors who have "reduce motion" turned on.

## Accessibility & SEO

- Skip link, focus-visible rings, semantic landmarks, labelled controls, `aria-expanded`
  on disclosures.
- Structured data: `EducationalOrganization` sitewide, `Service` per programme,
  `BlogPosting` per article, `FAQPage` on `/faq`.
- `sitemap.xml` and `robots.txt` are generated at build time from the content files.
