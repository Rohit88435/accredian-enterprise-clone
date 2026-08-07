# Ledger — Enterprise Upskilling Landing Page
### Full Stack Developer Intern Assignment — Partial Clone of Accredian Enterprise

This is a **partial recreation** of https://enterprise.accredian.com/, rebuilt from scratch in
Next.js with an original visual identity rather than a pixel-for-pixel copy (per the assignment
note to avoid copying templates directly). It keeps the same information architecture — hero,
trust bar, problem framing, program tracks, outcome stats, process, testimonials, and a lead
capture form — but expressed through its own design system ("Ledger": a transcript/academic-ledger
motif, since the product is enterprise training that's meant to be measured and certified).

## Setup Instructions

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

**Requirements:** Node.js 18.18+ (Next.js 14 requirement).

To build for production:

```bash
npm run build
npm start
```

### Deploying to Vercel

1. Push this repo to GitHub.
2. Import it at https://vercel.com/new.
3. No environment variables are required — accept the default Next.js build settings.

## Approach Taken

1. **Content pass first.** All copy lives in `lib/data.ts` as typed arrays/objects, so every
   section is data-driven rather than hardcoded — adding a fourth track or testimonial means
   editing one array, not touching JSX.
2. **Design system before layout.** Rather than defaulting to a generic SaaS look, I chose a
   palette and type system specific to the subject (enterprise training that produces a
   measurable "transcript"): a warm paper background, deep ink-navy, a brass accent standing in
   for academic credentialing, a serif display face (Fraunces) for headings, Inter for body text,
   and IBM Plex Mono for data/stat-style content. This is encoded in `tailwind.config.ts`.
3. **Component structure.** Each landing-page section is its own component
   (`Hero`, `TrustBar`, `GapSignals`, `Tracks`, `Stats`, `Process`, `Testimonials`, `LeadForm`,
   `Footer`), composed in `app/page.tsx`. Shared primitives (`Button`, `SectionHeading`) are
   reused across sections instead of duplicating markup.
4. **API integration (bonus).** `LeadForm` is a client component that POSTs to a real Next.js API
   route at `app/api/lead/route.ts`, which validates the payload (required fields, email format)
   and stores submissions in memory for the demo. In production this would write to a database or
   forward to a CRM webhook — the route is structured so swapping in that call is a one-line
   change.
5. **Responsiveness.** Built mobile-first with Tailwind breakpoints; the nav collapses into a
   toggled mobile menu, the hero and track grid stack to a single column, and the stat/process
   grids reflow from 4 → 2 → 1 columns.

## AI Usage Explanation

I used Claude (Anthropic) during development, specifically for:

- **Scaffolding the project structure** — generating the initial file tree, `tailwind.config.ts`
  tokens, and boilerplate for `layout.tsx` / API routes, so I could focus on the design decisions
  and component logic rather than typing config by hand.
- **First-draft copywriting** — Claude drafted the initial section copy (headlines, stat labels,
  testimonial placeholders) based on the reference site's actual sections, which I then edited for
  tone, trimmed for length, and rewrote where it read too generically.
- **Reviewing the design plan** — I asked Claude to sanity-check the palette/type choices against
  common "AI-generated site" defaults (e.g., the cliché cream-background-plus-terracotta look) and
  push toward something more specific to an enterprise-training product before writing any code.

**What I modified or would modify manually:** the exact copy, the specific stat numbers, and the
testimonial attributions are illustrative placeholders — before a real submission I'd replace them
with sourced content, run the actual dev server to screenshot and pixel-check spacing/contrast at
each breakpoint, and wire the lead form to a real database instead of the in-memory array.

## Improvements With More Time

- Replace the in-memory lead store with a real database (Postgres + Prisma or Supabase) and add
  basic rate-limiting/honeypot spam protection on `/api/lead`.
- Add scroll-triggered reveal animations for section entry (respecting `prefers-reduced-motion`,
  already stubbed in `globals.css`).
- Pull `trustedBy` logos as actual SVG marks instead of text, with a logo-cloud marquee on mobile.
- Add automated tests (Playwright) for the lead form's validation states and mobile nav toggle.
- Add an `/tracks/[slug]` detail page per program track using the same `lib/data.ts` source.
