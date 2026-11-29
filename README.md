# Eastel Prepaid SIM Website

A complete static website for selling Eastel prepaid SIM cards in Malaysia, with WhatsApp as the main sales channel.

- Plain **HTML5, CSS3 and vanilla JavaScript**. No framework, no build step, no backend, no API keys, no subscriptions.
- Works on any ordinary web hosting (cPanel, Exabytes, Apache, Nginx) and on Cloudflare Pages, Netlify and GitHub Pages. See `DEPLOYMENT.md`.
- Total size is about 1.1 MB, including the fonts and images.

## Pages

| URL | File |
|---|---|
| `/` | `index.html` (home) |
| `/mobile-plans/` | `mobile-plans/index.html` |
| `/buying-guide/` | `buying-guide/index.html` |
| `/blog/` | `blog/index.html` |
| `/blog/how-to-choose-prepaid-sim-malaysia/` | article |
| `/blog/compare-mobile-data-plans/` | article |
| `/blog/how-much-data-do-you-need/` | article |
| `/blog/mobile-hotspot-explained/` | article |
| `/blog/prepaid-sim-checklist/` | article |
| `/faq/` | `faq/index.html` |
| `/contact/` | `contact/index.html` |
| (any missing URL) | `404.html` |

Each page lives in its own folder as `index.html`, so URLs stay clean (`/mobile-plans/` rather than `/mobile-plans.html`) on every host.

## Project structure

```
eastel-website/
├── index.html                 Home
├── mobile-plans/index.html
├── buying-guide/index.html
├── blog/index.html            Blog list
├── blog/<article>/index.html  5 SEO articles
├── faq/index.html
├── contact/index.html
├── 404.html
├── css/style.css              All styles (brand colours at the top in :root)
├── js/config.js               ← WhatsApp number setting
├── js/main.js                 Menu, FAQ, comparison, contact form, WhatsApp links
├── assets/
│   ├── images/                Hero, phone, blog covers, Open Graph image (WebP + JPG)
│   ├── icons/                 Icon reference (icons are inline SVG in the pages)
│   ├── logo/                  Official Eastel logo (eastel-logo.jpg)
│   └── fonts/                 Manrope + Inter (WOFF2, SIL Open Font License)
├── sitemap.xml
├── robots.txt
├── .htaccess                  Apache/cPanel: 404 page, caching, compression
├── _headers                   Netlify/Cloudflare Pages: caching, security headers
├── README.md
├── DEPLOYMENT.md
├── SEO-CHECKLIST.md
└── TEST-REPORT.md
```

## Common edits

### WhatsApp number
Open `js/config.js` and change `whatsappNumber` (digits only, international format, e.g. `601176065509`) and `whatsappDisplay`.
JavaScript updates every WhatsApp button from this file. Every link also has the number written into the HTML so it works without JavaScript. To change that too, search-and-replace `601176065509` and `011-7606 5509` across all `.html` files.

### Plan details
Plans appear in three places on `index.html` and `mobile-plans/index.html`: the plan cards, the comparison table and the FAQ. They also appear on `faq/index.html`, `buying-guide/index.html` and in the blog articles. Search for the plan name (e.g. `EZ35`) to find each mention. The comparison table also feeds the mobile plan picker automatically.
**Before publishing, re-check every figure against https://eastel.com.my/mobile-plan/.** The figures were checked on 29 November 2026.

### Logo
`assets/logo/eastel-logo.jpg` is the official Eastel logo supplied by the site owner, kept unchanged (447×447 JPG on a black background). It's used in the header, mobile header and footer, and as the favicon. The header and footer are pure black (#000) so the logo's background blends in. If you later get an approved transparent version, save it in `assets/logo/` and update the `<img>` and `<link rel="icon">` tags.

### Domain
The site assumes the domain **https://eastel-my.my**. If you use another domain, search-and-replace `https://eastel-my.my` across all `.html` files, `sitemap.xml` and `robots.txt`.

### Colours and fonts
Edit the `:root` block at the top of `css/style.css`.

## Preview on your computer
- **Quickest:** double-click `index.html`. The site detects it's opened from disk and fixes the page links.
- **Closest to the real thing:** run a local web server in this folder, e.g. `python3 -m http.server 8000`, then open http://localhost:8000.

## Licences
- **Fonts:** Manrope and Inter are under the SIL Open Font License 1.1 (see `assets/fonts/LICENSE-*.txt`). They're free to self-host.
- **Images:** the Eastel logo was supplied by the site owner. All other images and icons were created for this project; no stock photos are used.
- **Brand:** "Eastel" and its plan names belong to Eastel. Plan information is sourced from eastel.com.my.
