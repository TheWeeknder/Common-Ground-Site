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
| Services and prices | `services/components/servicesData.ts` |
| FAQ questions and answers | `faqs/components/FAQSection.tsx` |
| Shop hours, address, contact info | `home/components/Footer.jsx` |
| Map on the home page | `home/components/LocationHoursSection.jsx` (Google Maps embed URL) |
| Team members and photos | `home/components/TeamSection.tsx` |
| Portfolio / gallery images | `gallery/components/Gallery24.tsx` |
| Home page hero | `home/components/Hero.jsx` |
| Site title and description (SEO), fonts | `app/layout.tsx` |
| Images and logos | `public/` (served from `/`, e.g. `public/assets/x.jpg` → `/assets/x.jpg`) |

`lib/site.ts` is the single source of truth for links. Change the booking URL there, and don't hard-code it in components.

**Remote images:** `next/image` only loads external images from hosts listed in `next.config.ts`. Put shop photos in `public/assets/` instead, or add the host to `remotePatterns`.

## Placeholder content still to replace

- **Gallery**: uses stock images from a CDN. Swap in real work photos.
- **Team**: names and photos are placeholders.
- **Map**: the embed points at the wrong location. Generate a new embed from Google Maps (Share → Embed a map) for the shop's address.
- **FAQ**: the "Where are you located?" answer is a placeholder.
- **Footer**: the email link is marked with a TODO.

## Project layout

```
app/                 Routes: / , /services, /gallery, /faqs, /about
components/          Shared UI (SiteNav, PageHeader)
home/components/     Home page sections + Footer
services/components/ Services page + data
gallery/components/  Portfolio grid
faqs/components/     FAQ accordion
lib/                 Site config (site.ts) and utils
public/              Static files: logos, images
script.js            k6 load test against the live site (not part of the app)
```
