# Lawan Engineering Turning LLC: website

Scroll-driven 3D website (React + Vite + Three.js + GSAP + Lenis + Tailwind). Bilingual EN / AR (RTL).

## Run
```
npm install
npm run dev        # http://localhost:5173
npm run build      # output in dist/  (static, deploy anywhere)
```
Deploy `dist/` to Vercel / Netlify / Cloudflare Pages (SPA rewrites are already included: `vercel.json`, `public/_redirects`).

## FILL THESE IN (one file: `src/content/company.ts`)
Everything unverified is `null` and the site hides what is missing, so nothing fake is shown.
- `whatsapp` (digits only, e.g. `"971501234567"`): turns every WhatsApp button live
- `landline`, `email`, `hours`
- `mapsUrl` (exact Google Business pin), `reviewUrl`
- `domain` (also replace `YOUR-DOMAIN.ae` in `public/robots.txt` and `public/sitemap.xml`)
- `licenceNo`, `established`, `postalCode`
- `reviews` (real Google reviews only), `social`
- Logo: already set (circular, `public/brand/`, favicons in `public/`). To swap it, replace those files.

## Copy
All text (EN + AR) is in `src/content/copy.ts`. Have a native Arabic speaker give the Arabic one read-through.
Services were written from the project photos supplied by the owner. Materials and industries are typical for this kind of workshop and are not confirmed: edit to match reality.

## Notes
- No invented stats, certificates, clients or reviews anywhere.
- Quote form has no backend: it builds a ready message and opens WhatsApp (or email) once those are set.
- 3D scene: `src/scene/` (part profile in `profile.ts`, scroll choreography keyframes at the top of `Scene.tsx`).
- Respects `prefers-reduced-motion`; falls back to a static graphic without WebGL.

## Pages
Home, Services (one page, tabs per service, deep links like `/en/services#ducting`), Projects (photo gallery with filters + lightbox), About, Contact (form + map + FAQ). Old `/services/<slug>` URLs redirect to Services.

## Photos
Files live in `public/photos/`: `{id}.webp` (full, lightbox) and `{id}-t.webp` (480x480 square thumbnail). To add one: add both files, then one line in `src/content/gallery.ts` (id, category, English + Arabic caption). Keep all thumbnails square so the grid stays uniform.
