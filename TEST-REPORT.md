# Test report — 29 November 2026 (final, after logo and source update)

**How it was tested:** the site was served from a local web server and opened in headless Chromium (Playwright) at:
- **Desktop:** 1440×900
- **Mobile:** 390×844, as a touch device

Every page was loaded at both sizes, scrolled fully and screenshotted.

## Results

| Check | Result |
|---|---|
| All 12 pages load (home, 5 main pages, blog list, 5 articles, 404) | ✅ Pass |
| Console errors or failed requests | ✅ None |
| Broken internal links (every `<a>` on every page) | ✅ None |
| Broken or missing images or assets | ✅ None (images checked after scrolling, so lazy images load) |
| Images without an `alt` attribute | ✅ None |
| Horizontal overflow on mobile (390px) | ✅ None on any page |
| One H1 per page | ✅ Pass (12/12) |
| Placeholder or template text (`[YOUR`, lorem, TODO, XXXX, undefined, NaN) | ✅ None found |
| Every WhatsApp link matches `https://wa.me/601176065509` (optionally with `?text=`) | ✅ Pass on every page |
| Plan buttons send a plan-specific message (EZ15–EZ98) | ✅ Pass. E.g. "Hi, I'd like to get the Eastel EZ50 plan (RM50, 500GB, 30 days)." |
| Header WhatsApp button, floating button, footer button, final call-to-action | ✅ Pass |
| Floating WhatsApp button hidden at top, shown after scrolling | ✅ Pass |
| Mobile menu opens, links visible, closes with Escape and on link tap | ✅ Pass |
| FAQ accordion opens (native `<details>`, works without JavaScript) | ✅ Pass |
| Comparison: table on desktop, plan picker on mobile; picking EZ98 shows 999GB with an EZ98 WhatsApp button | ✅ Pass |
| Contact form opens WhatsApp with name, plan and message filled in | ✅ Pass. Produced: "Hi, I'm Aina. I'm interested in the EZ50 plan (RM50). Need hotspot for laptop." |
| Opened from disk (`file://`): folder links switch to `index.html` | ✅ Pass |
| `sitemap.xml`: every URL maps to a real page | ✅ Pass (11/11) |
| JSON-LD structured data is valid JSON | ✅ Pass (11 blocks) |
| Open Graph image and title on every page | ✅ Pass |

## Logo, source and disclaimer audit

| Check | Result |
|---|---|
| Original uploaded logo included unchanged as `assets/logo/eastel-logo.jpg` (447×447 JPG, SHA-256 `26356a08…fc6d2619`, same as the upload) | ✅ Pass |
| Same logo file used in the desktop header, mobile header and footer on all 12 pages | ✅ Pass (24/24 page × screen-size checks) |
| Logo loads at full resolution and is never stretched (shown width = height) | ✅ Pass |
| Favicon and Apple touch icon point to the same logo file | ✅ Pass |
| No placeholder, text-based or redrawn logo anywhere; old logo files deleted | ✅ Pass |
| Social-share image and hero phone graphic use the official logo image | ✅ Pass |
| Previous source domain anywhere in the project (HTML, CSS, JS, Markdown, XML, TXT) | ✅ Zero occurrences; every source link uses eastel.com.my |
| Footer's last line reads exactly "Plan information from eastel.com.my, checked 29 November 2026, and subject to change by Eastel." | ✅ Pass on all 12 pages |
| "eastel.com.my" in that line links to https://eastel.com.my/ | ✅ Pass |
| Plan details re-checked on https://eastel.com.my/mobile-plan/ and its Terms and Conditions page | ✅ EZ15–EZ98 and the RM3/RM7 passes match |

## Fixed during testing
- Hero and call-to-action text sat against the screen edge on mobile, so horizontal padding was added.
- The plans subheading was too dark on the dark background; it's now light.
- The duplicate plan footnote on the home page was removed.
- The roaming line wrapped awkwardly in narrow plan cards, so it was shortened.
- The phone image was too large on mobile and has been reduced.
- The floating WhatsApp button covered hero content on load; it now appears after scrolling.
- The short-pass cards were cramped on desktop and are now wider.
- The header and footer were changed to pure black so the logo's black background blends in. The logo is shown larger, with only its black margin hidden by its frame.
- "MORE FREEDOM." wrapped onto three lines on desktop; the hero now gives the headline more width.
- The carry-forward wording was updated to match eastel.com.my's terms (auto-renewal and the eligible renewal window).

## Not tested here
- Real phones and browsers other than Chromium (Safari/iOS, Samsung Internet, Firefox). Test on your own phone after upload.
- Opening WhatsApp itself. The test environment can't reach wa.me, so links were verified by their exact URL.
- Live hosting behaviour (`.htaccess`, `_headers`, HTTPS). Check after upload.
- Lighthouse scores on a live server.
