# Anshu Road Carriers website

Website for **anshuroadcarriers.in**. *On Time. Every Load.*

It's a static site: plain HTML, one CSS file and one small JavaScript file. There's no build step, framework or server code, so it loads fast and can be hosted anywhere that serves static files.

## Pages

| File | Page |
|---|---|
| `index.html` | Home: hero with motto, quick quote, services, fleet, how it works, coverage |
| `services.html` | Services and FAQ |
| `fleet.html` | Open and closed containers, a comparison table, vehicle sizes |
| `about.html` | Company, promise, business details |
| `contact.html` | Full quote form and contact details |
| `404.html` | Not-found page |

Other files:

- `css/styles.css`: all styles, with brand colours as CSS variables at the top
- `js/main.js`: mobile menu, form checks, and WhatsApp hand-off
- `brand/`: logos, icons, favicons and the web manifest from the brand kit
- `docs/BRAND.md`: brand guide (colours, fonts, logo rules)
- `docs/RESEARCH.md`: summary of the competitor research behind the design
- `CNAME`, `.nojekyll`, `robots.txt`, `sitemap.xml`: hosting and SEO files

## How customers reach you

- **Phone `+91 88863 44681`** is in the header on every page. On phones, a bar fixed to the bottom of the screen carries **Call now · WhatsApp · Quote** buttons.
- **Quote forms** have no backend. When a customer submits, WhatsApp opens with their details already typed, addressed to `918886344681`, and they press Send. To change the number, edit `WHATSAPP_NUMBER` in `js/main.js` and the `wa.me/` links in the HTML files.

## Filling in the placeholders

Every missing detail is shown on the page as a yellow box with a dashed outline, like **[GSTIN]**, so none of them can be missed. In the code, each one is a `<span class="ph">…</span>`. To find them all, search the HTML files for:

```
class="ph"
```

Replace each span with the real text. Once none remain, you can delete the `.ph` rule from `css/styles.css`.

The site also has two sections that are switched off. Both are HTML comments, ready to use once you have the material:

- **Testimonials / client logos** in `index.html` (search `TESTIMONIALS`)
- **Fleet photos** in `fleet.html` (search `FLEET PHOTOS`)

## Preview locally

Internal links use Cloudflare's clean URLs (`/fleet`, not `/fleet.html`), so preview with Wrangler:

```bash
cd ARC
npx wrangler dev
# open http://localhost:8787
```

## Deploy on Cloudflare

The site has no build step: Cloudflare just serves the files in this repo. Every push to `main` redeploys automatically.

**If your Cloudflare project is a Pages project** (Workers & Pages → Create → Pages → Connect to Git):
- Framework preset: **None**
- Build command: **leave empty**
- Build output directory: **`/`**

**If your Cloudflare project is a Worker** (Workers & Pages → Create → Worker → Import a repository):
- Build command: **leave empty**
- Deploy command: **`npx wrangler deploy`** (the default)
- `wrangler.jsonc` in this repo does the rest. Its `"name"` must match your Worker's name in the Cloudflare dashboard. It's set to `arc`; change it if your Worker is named differently.

Either way, `.assetsignore` keeps repo-only files (README, docs, config) off the live site. Unknown URLs show `404.html`. Cloudflare also serves tidy URLs, so `/fleet.html` redirects to `/fleet`.

**Custom domain:** in the Cloudflare project, open **Custom domains** and add `anshuroadcarriers.in` and `www.anshuroadcarriers.in`. The domain must use Cloudflare's nameservers (or the DNS records Cloudflare shows you). `CNAME` and `.nojekyll` are only for GitHub Pages and are ignored by Cloudflare.

## Test the Cloudflare setup locally (optional)

```bash
npx wrangler dev        # serves the site exactly as Cloudflare will, at http://localhost:8787
```
