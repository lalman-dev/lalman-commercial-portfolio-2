# LALMAN — Commercial Professional Portfolio

A premium, responsive personal portfolio for Lalman, focused exclusively on business development, sales, customer relationships and commercial coordination.

## Stack

- Next.js App Router
- React 19
- TypeScript (strict)
- Tailwind CSS v4 (CSS-first setup)
- Framer Motion for restrained reveal transitions
- Lucide React icons
- Next Image and `next/font` for image/font optimization

## Getting started

Use Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Before publishing

1. Open `src/data/site.ts` and add your public email address to `siteConfig.email`. Email buttons use `mailto:` links.
2. Add your WhatsApp number to `siteConfig.whatsapp` in international format using digits only (for example, `9715XXXXXXXX`). The floating WhatsApp button appears automatically once this is configured.
3. Add your approved commercial CV PDF to `public/` and set `siteConfig.cvUrl` to its public path (for example, `/Lalman-Commercial-CV.pdf`). The download buttons remain visibly disabled until a real CV file is configured.
4. Confirm the public location wording in `siteConfig.location`.
5. Set `NEXT_PUBLIC_SITE_URL` in your deployment environment to the real production URL. This is used for canonical metadata, Open Graph URLs and the sitemap.
6. Review all dates and performance figures once more before publishing. The metric labels intentionally distinguish target values from target achievement.
7. Confirm that the generated portrait is the final image you want to publish.

## Content integrity notes

- The public identity is **Lalman** only. No surname or initials are used.
- This is a commercial portfolio only. It intentionally excludes software development, programming, technical projects and the separate accounts/finance profile.
- The experience timeline reflects the two consecutive full-time roles confirmed during discovery.
- The Skillworld section describes B2B and B2C prospect conversations, course consultation, objections, WhatsApp follow-up, payment/enrolment coordination and Zoho CRM/Excel record keeping.
- Performance metrics are shown as supplied: typical individual target achievement, peak individual target achievement, monthly subscription target and monthly revenue target. The revenue figure is explicitly labelled as a target, not actual revenue.
- The 60–70 daily activity figure is omitted until its exact definition (unique leads, leads handled or total interactions) is confirmed.
- No testimonials, customer logos, client endorsements, case-study outcomes or unsupported claims have been added.
- Email, WhatsApp and CV actions are configurable. Email and CV actions stay inactive until their real details/assets are supplied; the floating WhatsApp action appears when a number is configured.

## Project structure

```text
src/
  app/
    globals.css       Design system and responsive styling
    layout.tsx        Root layout, fonts and SEO metadata
    page.tsx          Portfolio page and content sections
    icon.svg          Brand favicon
    robots.ts         Robots route
    sitemap.ts        Sitemap route
  components/
    floating-whatsapp.tsx  Floating WhatsApp contact action (enabled by configuration)
    reveal.tsx        Reduced-motion-aware section reveal
    site-header.tsx   Responsive navigation
  data/
    site.ts           Editable portfolio content and contact configuration
public/
  images/
    lalman-portrait.webp
```

## Editing content

Most text and structured information lives in `src/data/site.ts`. Page composition lives in `src/app/page.tsx`; styling and responsive breakpoints live in `src/app/globals.css`.

## Contact and CV configuration

The public contact details are configured in `src/data/site.ts`:

- Email: `lalman.dev7@gmail.com`
- WhatsApp: `+971565887134` (the floating button converts this to the digits-only `wa.me` format)
- CV download URL: `/lalman_cv.pdf`

To activate the CV download, place your approved commercial CV PDF at:

```text
public/lalman_cv.pdf
```

The download buttons already point to this path. No code changes are needed when you add or replace the PDF.
