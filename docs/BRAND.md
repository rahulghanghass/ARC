# Anshu Road Carriers — Brand Kit

Final logo: **Concept 09 "Express Forward"**, the italic speed-cut ANSHU wordmark with the twin forward chevrons, the red ROAD CARRIERS badge, and the tagline **On Time. Every Load.**

All lettering in the SVG files has been converted to vector shapes. The logos look identical in every browser and don't need any fonts installed.

---

## What's in this folder

| File | Use it for |
|---|---|
| `logo/anshu-logo.svg` | **Main logo** with tagline, on white or light backgrounds (website header, hero, documents) |
| `logo/anshu-logo-no-tagline.svg` | Compact header / navbar, small spaces |
| `logo/anshu-logo-white.svg` | Main logo on **dark/navy** backgrounds (footer, dark hero) |
| `logo/anshu-logo-white-no-tagline.svg` | Compact version on dark backgrounds |
| `logo/*.png` | Same logos as transparent PNGs (2000 px wide) for WhatsApp, email signatures, Word, social posts |
| `icon/anshu-icon.svg` / `.png` | Chevron icon alone, on light backgrounds |
| `icon/anshu-icon-white.svg` / `.png` | Chevron icon alone, on dark backgrounds |
| `favicon/favicon.svg`, `favicon.ico`, `favicon-16/32/48.png` | Browser tab icon |
| `favicon/apple-touch-icon.png` (180 px) | iPhone home-screen icon |
| `favicon/icon-192.png`, `icon-512.png` | Android / installable web app icon |
| `site.webmanifest` | Web app manifest that points at the icons |

---

## Colours

| Name | HEX | Use |
|---|---|---|
| Navy | `#0B1F3A` | Main brand colour, headings, dark sections, footer |
| Express Red | `#D7261E` | Accent: buttons, highlights, badge, speed lines |
| White | `#FFFFFF` | Backgrounds, text on navy/red |
| Light Grey | `#F4F6F9` | Alternate section backgrounds |
| Body Text | `#1B2640` | Paragraph text |
| Muted Text | `#5B6675` | Captions, secondary text |

```css
:root {
  --brand-navy: #0B1F3A;
  --brand-red: #D7261E;
  --brand-white: #FFFFFF;
  --brand-grey: #F4F6F9;
  --text: #1B2640;
  --text-muted: #5B6675;
}
```

## Fonts (for website text, from Google Fonts, free)

- **Headings:** Barlow Condensed, Bold/ExtraBold *Italic* (matches the logo)
- **Body text:** Lexend, Regular 400 / Medium 500 / SemiBold 600

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@1,700;1,800&family=Lexend:wght@400;500;600&display=swap" rel="stylesheet">
```

---

## Logo rules

- **Background:** use the navy/red logo on white or light backgrounds and the **white** version on navy or dark photos. Never put the navy logo on a dark background.
- **Clear space:** keep empty space around the logo at least the height of the red ROAD CARRIERS badge.
- **Minimum size:** full logo at least **180 px wide** on screen. Below that, use the no-tagline version (min 120 px) or the chevron icon.
- **Don't** stretch, recolour, rotate, add shadows/outlines, or retype the logo in another font.

---

## Using it in your website (Claude Code)

Put this whole folder in your project's public/static folder, e.g. `public/brand/` (Next.js, Vite, plain HTML) so files are served at `/brand/...`.

**Favicon tags (inside `<head>`):**
```html
<link rel="icon" href="/brand/favicon/favicon.ico" sizes="any">
<link rel="icon" href="/brand/favicon/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/brand/favicon/apple-touch-icon.png">
<link rel="manifest" href="/brand/site.webmanifest">
<meta name="theme-color" content="#0B1F3A">
```

**Header logo:**
```html
<a href="/" aria-label="Anshu Road Carriers home">
  <img src="/brand/logo/anshu-logo-no-tagline.svg" alt="Anshu Road Carriers" width="180" height="58">
</a>
```

**Footer logo (on navy):**
```html
<img src="/brand/logo/anshu-logo-white.svg" alt="Anshu Road Carriers — On Time. Every Load." width="260" height="68">
```

---

## Ready-to-paste prompt for Claude Code

> I'm building the website for **Anshu Road Carriers**, a road transport and logistics company based in Hyderabad, Telangana (domain: anshuroadcarriers.in). The brand kit is in `public/brand/` — read `public/brand/BRAND.md` first and follow it exactly: use the SVG logos from `public/brand/logo/` (no-tagline version in the header, white version in the navy footer), the favicon tags it lists, the colour variables (navy `#0B1F3A`, red `#D7261E`), Barlow Condensed italic for headings and Lexend for body text. Tagline: "On Time. Every Load." Build a fast, mobile-first site with these pages: Home (hero with tagline and a "Get a Quote" button, services, why choose us, coverage, contact strip), Services, About, and Contact (quote request form with name, phone, pickup city, drop city, goods type, weight, date). Keep it accessible (alt text, 4.5:1 contrast, 44px tap targets) and use placeholders like [PHONE NUMBER] wherever real details are missing — don't invent facts or numbers.
