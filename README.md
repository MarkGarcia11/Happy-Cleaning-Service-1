# Happy Cleaning Service: Website

A premium multi-page website for Happy Cleaning Service, built with Next.js (App Router), TypeScript, Tailwind CSS, Motion, Drizzle ORM, and PostgreSQL.

## Local development

```bash
npm install
cp .env.example .env        # then set DATABASE_URL
npx drizzle-kit push        # creates the inquiries table
npm run dev
```

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Yes (for forms) | PostgreSQL connection string |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical URLs, sitemap, Open Graph |
| `RESEND_API_KEY`, `INQUIRY_TO_EMAIL`, `INQUIRY_FROM_EMAIL` | Optional | Email alerts for new inquiries |

## Deploy to Vercel

1. Push this repository to GitHub.
2. In Vercel, click **Add New Project** and import the repository.
3. Add a PostgreSQL database (Vercel Postgres/Neon, Supabase, or any hosted Postgres) and set `DATABASE_URL`.
4. Set `NEXT_PUBLIC_SITE_URL` to your production domain.
5. Run `npx drizzle-kit push` once against the production database.
6. Deploy. To connect the existing GoDaddy domain, add it in Vercel's domain settings and update DNS at GoDaddy yourself. Nothing in this repository changes DNS automatically.

## Content to confirm before launch

Search for `[PLACEHOLDER` and the bracketed items in `src/lib/site.ts` and the page files. These cover the street address, business hours, testimonials, team bios, insurance and qualification documents, healthcare credentials, service coverage for Orange County and Riverside, and the legal pages.

## Project structure

- `src/app`: pages, API route (`/api/inquiries`), robots and sitemap
- `src/components/ui.tsx`: design primitives and motion components
- `src/components/home`: homepage sections
- `src/components/inquiry-form.tsx`: conditional quote and contact form
- `src/lib/site.ts`: business info, navigation, and form validation schemas
- `src/db`: Drizzle client and schema
