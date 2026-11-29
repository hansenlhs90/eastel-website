# Deployment guide

The website is a folder of static files. Upload the **contents** of `eastel-website/`, so that `index.html` sits at the top of your site. Nothing needs installing or building.

Before you go live:
1. Re-check plan details against https://eastel.com.my/mobile-plan/.
2. Confirm the WhatsApp number in `js/config.js`.
3. If your domain isn't `eastel-my.my`, replace `https://eastel-my.my` everywhere (see README).

---

## A. cPanel hosting (including Exabytes)

1. Log in to cPanel and open **File Manager**.
2. Go to **public_html**. For an add-on domain or subdomain, open that domain's folder instead.
3. Click **Upload** and upload the ZIP file.
4. Right-click the ZIP and choose **Extract**. This creates an `eastel-website` folder.
5. Open `eastel-website`, select all files (**Select All**, including the hidden `.htaccess`; turn on *Settings › Show Hidden Files* if you don't see it), choose **Move**, and move them to `/public_html`.
6. Delete the empty `eastel-website` folder and the ZIP.
7. Visit your domain. Then test a missing page such as `/abc` to see the 404 page.
8. **SSL:** in cPanel, open **SSL/TLS Status** (or Exabytes' free SSL / AutoSSL) and issue a certificate for the domain. Once HTTPS works, uncomment the *Force HTTPS* block in `.htaccess`.

The `.htaccess` file sets the 404 page, compression and browser caching. Each block only runs if your host supports it, so it won't break the site.

## B. Other Apache or Nginx hosting

- **Apache:** upload the files to the document root. `.htaccess` is picked up automatically if `AllowOverride` is enabled.
- **Nginx:** upload to the web root and add `error_page 404 /404.html;` and `index index.html;` to the server block.

## C. Cloudflare Pages

1. Cloudflare dashboard › **Workers & Pages** › **Create** › **Pages** › **Upload assets**.
2. Name the project, then drag in the **contents** of `eastel-website/` (or the folder itself).
3. Deploy. Cloudflare gives you a `*.pages.dev` address.
4. **Custom domains** › add `eastel-my.my` and follow the DNS steps.
5. `404.html` and `_headers` are used automatically.

## D. Netlify

1. Log in at app.netlify.com › **Add new site** › **Deploy manually**.
2. Drag the `eastel-website` folder onto the page.
3. Netlify gives you a `*.netlify.app` address. Under **Domain management**, add your domain.
4. `404.html` and `_headers` are used automatically.

## E. GitHub Pages

1. Create a repository and upload the **contents** of `eastel-website/` to the root of the `main` branch. Include `.htaccess` and `_headers` (they're harmless there).
2. Repository **Settings** › **Pages** › Source: *Deploy from a branch* › `main` / `(root)` › Save.
3. To use your own domain, enter it under **Custom domain** (GitHub adds a `CNAME` file) and set your DNS as GitHub instructs.

Note: if you publish at a sub-path (e.g. `username.github.io/eastel/`) instead of a custom domain, every page works except the 404 page's styling, because it uses root paths. With a custom domain everything works.

## After going live

1. Open the site on a phone and a computer. Tap a plan's WhatsApp button to confirm it opens a chat with the right number.
2. Add the site to **Google Search Console** and submit `https://eastel-my.my/sitemap.xml`.
3. Share a page link on WhatsApp or Facebook to check the preview image (`assets/images/og-eastel.jpg`).
4. Re-check Eastel's plan page regularly, and update the site whenever Eastel changes a plan.
