# SEO checklist

## Done in this build
- [x] Unique `<title>` on every page, 38–62 characters.
- [x] Unique meta description on every page, 97–151 characters.
- [x] Exactly one H1 per page; H2 for sections, H3 for cards and sub-points.
- [x] Clean URLs: `/mobile-plans/`, `/blog/how-much-data-do-you-need/` and so on.
- [x] `<link rel="canonical">` on every page (domain: https://eastel-my.my).
- [x] Open Graph and Twitter card tags on every page, with a 1200×630 share image (`assets/images/og-eastel.jpg`).
- [x] `sitemap.xml` (11 URLs) and `robots.txt` (points to the sitemap).
- [x] Structured data (JSON-LD), all checked as valid JSON:
  - WebSite (home)
  - ItemList of plan Products/Offers (home, mobile plans)
  - FAQPage (home, FAQ)
  - Blog (blog list)
  - BlogPosting (each article)
- [x] Alt text on meaningful images. Decorative images use `alt=""`, and icons are hidden from screen readers.
- [x] Internal links: every article links to related articles, the buying guide and the plans page. The home page links to all main pages.
- [x] Keyword themes covered naturally, without stuffing:
  - prepaid SIM Malaysia
  - prepaid mobile plans Malaysia
  - mobile data plans Malaysia
  - high data prepaid plan Malaysia
  - prepaid SIM card Malaysia
  - mobile hotspot plan Malaysia
- [x] Fast loading: about 1.1 MB for the whole site, WebP images, self-hosted WOFF2 fonts with `font-display: swap`, no third-party scripts, lazy-loaded images below the fold.
- [x] Mobile friendly: responsive at 390px, tablet and desktop, with no horizontal scrolling (tested).
- [x] `lang="en-MY"`, viewport meta and theme colour set.

## To do after publishing
- [ ] Add the site to Google Search Console and submit `https://eastel-my.my/sitemap.xml`.
- [ ] Optionally add Bing Webmaster Tools.
- [ ] Test a few pages in Google's Rich Results Test (FAQ, articles).
- [ ] Turn on HTTPS and the Force-HTTPS rule in `.htaccess` (cPanel hosts).
- [ ] Publish a new useful article every 1–2 weeks. Copy an existing article folder, then update its title, description, canonical, `og:` tags, JSON-LD and `sitemap.xml`.
- [ ] Update plan figures and "checked" dates whenever Eastel changes its plans.

No search ranking is guaranteed. Results depend on content quality, competition and time.
