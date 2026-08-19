# Iron & Oak Fitness — sellable build

## What was fixed

1. **Lead form actually works now.** It posts JSON to `config.js → formEndpoint`
   (wire this to Formspree, Getform, or an n8n webhook). Until you set one,
   it falls back to opening the visitor's email client so leads still land
   somewhere. Includes a honeypot field to cut spam, a loading state on the
   submit button, and a local backup of the last 50 submissions.
2. **One-file rebrand.** `config.js` holds business name, phone, email,
   address, hours, map embed, and social links. Every place those appear in
   `index.html`, `privacy-policy.html`, and `terms.html` is tagged with
   `data-cfg` / `data-cfg-attr` and fills in automatically — including the
   SEO schema block, so you don't edit business info in two places.
3. **Broken image paths fixed** (`../images/` → `images/`) and placeholder
   images added so nothing shows a broken-image icon out of the box.
4. **Real SEO basics**: favicon, `og:image`, canonical URL, theme-color, and
   a `LocalBusiness` JSON-LD schema (helps Google Maps / local search).
   Plus `robots.txt` and `sitemap.xml`.
5. **Legal pages**: `privacy-policy.html` and `terms.html`, linked from the
   footer instead of dead `#contact` anchors.
6. **Accessibility**: skip-to-content link, semantic `<main>` landmark,
   visible focus states, honeypot field hidden from screen readers correctly.

## Still needed before handing this to a real client

- **Real photos** — replace everything in `/images` (clearly labeled
  placeholders) with the gym's actual photos, sized as noted on each one.
- **Real business details** — fill in `config.js` with their actual name,
  address, phone, email, hours, and correct `lat`/`lng` for the map.
- **A form endpoint** — create a free Formspree account (or point it at an
  n8n webhook if you want submissions to trigger a WhatsApp confirmation)
  and paste the URL into `config.js → formEndpoint`.
- **Legal review** — both legal pages are generic templates, flagged as such
  in-page. A local lawyer should check them, especially the liability
  waiver language for the gym.
- **Hosting + domain** — deploy (Netlify/Vercel/Cloudflare Pages all have
  free tiers to start) and connect their domain.
- **Analytics** — add Google Analytics/Plausible once you know what they
  want tracked.

## Selling this

- Package it in tiers: **Starter** (site + their content, no automation),
  **Growth** (+ this lead pipeline wired to email/WhatsApp + SEO setup),
  **Managed** (+ monthly hosting & content updates).
- Get one real pilot client's content and a live link before pitching cold —
  it converts far better than a generic template.
