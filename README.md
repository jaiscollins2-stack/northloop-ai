# Northloop public website

Standalone static site for free Vercel hosting. No build step.

## Pages
- `/` — homepage (hero, adaptive 30s video, services, sample demo, trust, ROI calculator, pricing, FAQ, booking request)
- `/privacy` — Privacy Policy (separate page)
- `/terms` — Terms & Conditions (separate page, includes paid-period/renewal rule)

## Booking (important)
This static site has no private backend. The booking form opens a prefilled email to
jaiscollins.ai@gmail.com; a consultation is confirmed only when Northloop replies.
It does **not** claim instant confirmed booking or CRM sync.

For true instant booking + CRM sync, add a backend, e.g.:
1. Vercel serverless functions + a database (Neon/Supabase free tier) for slots/bookings,
   with an owner-only admin view protected by auth; or
2. A scheduling service (Cal.com free tier) embedded/linked, with webhooks into the CRM; and
3. Transactional email (Resend free tier) for confirmations, plus a webhook/cron that
   upserts bookings into the Northloop CRM.

## SEO / indexing
- Unique titles/meta descriptions, canonical URLs, Open Graph/Twitter cards, JSON-LD
  (ProfessionalService + FAQ), `robots.txt`, `sitemap.xml`, favicon.
- Canonical/OG/sitemap URLs currently point to `https://northloop-ai.vercel.app/`.
  If the production domain changes, update them in `index.html`, `privacy.html`,
  `terms.html`, `robots.txt` and `sitemap.xml`.
- After deployment: add the site to Google Search Console, submit `sitemap.xml`,
  and request indexing. Publishing alone does not guarantee Google indexing or ranking.

## Deploy to Vercel (free)
Project-name candidates, in order: `northloop` (→ https://northloop-ai.vercel.app),
`northloop-ai`, `getnorthloop`.

Option A — Vercel CLI:
```bash
cd ~/workspace/northloop-public
npx vercel --prod
# choose/create project named: northloop
```

Option B — dashboard: vercel.com → Add New → Project → import/upload this folder,
framework preset "Other", no build command, output directory = project root.

Do not buy a domain or upgrade unless Jais explicitly approves. A custom domain can be
attached later; update canonical/OG/sitemap URLs when that happens.

## Assets
- `assets/hls/` — adaptive HLS renditions (360p/540p/720p), start level chosen from
  `navigator.connection`, adjusts during playback, MP4 fallback.
- `assets/northloop-30s-web.mp4` — lightweight fallback. `assets/poster.jpg` — poster.
- Video loads only on play (`preload="none"`).
