# Common Ground Barbershop — Website

Marketing site for Common Ground Barbershop. Live at **https://commongroundsite.vercel.app**.

Built with Next.js (App Router), React, Tailwind CSS (with the Relume preset), framer-motion and lucide-react icons. Hosted on Vercel.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build — run this before pushing to catch errors
npm run lint
```

## Deploy

The site is hosted on Vercel and connected to the GitHub repo. Pushing to `main` deploys to production. Vercel also builds a preview for every other branch and pull request.

## Where to change things

| What | File |
| --- | --- |
| Booking link, Instagram link, nav menu, logo | `lib/site.ts` |
| Shop phone, email, address, hours | `BUSINESS` in `lib/site.ts` (used by the footer and Google's structured data) |
| Site domain, name, default description | `SITE_URL`, `SITE_NAME`, `SITE_DESCRIPTION` in `lib/site.ts` |
| Services and prices | `services/components/servicesData.ts` |
| FAQ questions and answers | `faqs/components/FAQSection.tsx` |
| Map on the home page | `home/components/LocationHoursSection.jsx` (Google Maps embed URL) |
| Team members and photos | `home/components/TeamSection.tsx` |
| Portfolio / gallery images | `gallery/components/Gallery24.tsx` |
| Home page hero | `home/components/Hero.jsx` |
| Default page title and fonts | `app/layout.tsx` |
| A page's title and description | the `metadata` export at the top of that page in `app/` (uses `pageMetadata` from `lib/seo.ts`) |
| Images and logos | `public/` (served from `/`, e.g. `public/assets/x.jpg` → `/assets/x.jpg`) |

`lib/site.ts` is the single source of truth for links. Change the booking URL there, and don't hard-code it in components.

**Remote images:** `next/image` only loads external images from hosts listed in `next.config.ts`. Put shop photos in `public/assets/` instead, or add the host to `remotePatterns`.

## SEO

- `app/sitemap.ts` → `/sitemap.xml`. **Add any new page here.**
- `app/robots.ts` → `/robots.txt`
- `app/opengraph-image.tsx`: the preview image shown when a link to the site is shared
- `components/LocalBusinessSchema.tsx`: structured data that tells Google this is a barbershop in Edmonton. It reads from `BUSINESS` in `lib/site.ts`, so filling in the real details there updates the footer and Google's data together.
- `/about` permanently redirects to `/#about` (`next.config.ts`).

After deploying, submit `https://commongroundbarbershop.com/sitemap.xml` in Google Search Console. Check the home page with Google's Rich Results Test.

## Placeholder content still to replace

- **Shop details**: phone, email, street address and postal code in `BUSINESS` (`lib/site.ts`) are empty. Nothing is shown until they're filled in. Never put placeholder values there: Google reads them as real.
- **Photos**: the gallery, the home carousel and the two home-page banner photos are stock images. The banner photos show another business's signage. Swap in photos of the shop and your work.
- **Team**: names and photos are placeholders.
- **Map**: the embed points at the wrong location. Generate a new embed from Google Maps (Share → Embed a map) for the shop's address.

## Project layout

```
app/                 Routes: / , /services, /gallery, /faqs, plus sitemap/robots/share image
components/          Shared UI (SiteNav, PageHeader, LocalBusinessSchema)
home/components/     Home page sections + Footer
services/components/ Services page + data
gallery/components/  Portfolio grid
faqs/components/     FAQ accordion
lib/                 Site config (site.ts), page metadata helper (seo.ts), utils
public/              Static files: logos, images
script.js            k6 load test against the live site (not part of the app)
```
