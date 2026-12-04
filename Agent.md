# Agent guide: rsalaw.ca

Read this before changing anything. It covers what the site does, how it is built, how to publish, and what has been done so far.

**This repository is public.** Never commit passwords, API keys, tokens or private client information.

## 1. What the site is

Website for RSA LAW, the practice of Sourabh Ahuja in Brampton, Ontario: criminal law, real estate law, immigration law and notary services. Nothing is sold. The goal is enquiries and appointment requests, and being found in local search.

Visitors can:

- read about the firm, its services and common legal questions
- request an appointment or send a message (emailed to the lawyer)
- call or message on WhatsApp
- read blog articles
- look up Brampton criminal court Zoom details

## 2. Architecture

```
Browser
  |
  v
rsalaw.ca (Hostinger)
  |-- /          Next.js 16 app (App Router, React 19, Node 22), server rendered
  |-- /cms       WordPress, headless: content editing and form handling only
        |-- REST  /cms/wp-json/wp/v2/...                  pages and posts (read by Next.js)
        |-- REST  /cms/wp-json/contact-form-7/v1/...      form submissions (posted by the browser)
```

- No database or API routes of its own in the Next.js app.
- WordPress plugins: Yoast SEO, Contact Form 7 (form id 5), and `wordpress-plugin/cf7-headless-spamguard.php` (honeypot spam check and enquiry recipient). The copy here is for reference: deploying the website does **not** update the plugin on WordPress.
- Content fetched from WordPress is revalidated every 60 seconds.
- Plain CSS with design tokens ("navy and gold"), no CSS framework. Fonts are self-hosted through `@fontsource-variable` (Cormorant Garamond, Source Sans 3).
- Optional environment variables: `WP_API` (default: the live WordPress REST API) and `CF7_FORM_ID` (default 5).

## 3. Where to change things

| What | Where |
|---|---|
| Phone, email, address, WhatsApp link, Analytics ID, home page practice cards, booking options | `lib/data.js` |
| Service and matter pages (text and FAQs) | `lib/services.js` |
| Brampton court Zoom table | `lib/zoom.js` |
| Home page text | `app/page.js` |
| Header, navigation, Resources menu | `components/Header.js` |
| Footer, default SEO metadata, business schema | `app/layout.js` |
| Styles | `app/globals.css` |
| Sitemap, robots | `app/sitemap.js`, `app/robots.js` |
| Cache headers, www redirect | `next.config.js` |
| About, Services, Privacy Policy, Terms, blog articles | WordPress admin (`/cms/wp-admin`) |

### Routes

| Route | Source of content |
|---|---|
| `/` | code, plus three latest posts from WordPress |
| `/about`, `/services`, `/terms` | WordPress pages |
| `/privacy-policy` | WordPress page with slug `privacy-policy-2` (a default draft held the original slug) |
| `/services/[area]`, `/services/[area]/[matter]` | `lib/services.js` |
| `/blog`, `/blog/[slug]` | WordPress posts |
| `/criminal-court-zoom-links` | `lib/zoom.js` |
| `/book`, `/contact` | code, with the shared `RequestForm` |

To add a service or matter page, add an entry in `lib/services.js`; routes and sitemap follow. Footer links are listed by hand in `app/layout.js`. A new standalone page must be added to `app/sitemap.js`.

## 4. Working on it

```bash
npm install
npm run dev     # reads content from the live WordPress
npm run build   # must pass before publishing
```

Forms post to a same-domain path, so they only work on the live site.

### Publishing

A git push does **not** publish. The site is deployed to Hostinger as a zip of this folder:

```bash
zip -q -r -X /tmp/rsalaw-app.zip . -x 'node_modules/*' '.next/*' '.git/*' '.env*' '.npmrc' '*.md' 'wordpress-plugin/*' '._*' '*/._*' '.DS_Store'
```

Deploy it with the Hostinger MCP tool `hosting_deploy`: domain `rsalaw.ca`, type `nodejs`, appType `next`, nodeVersion 22, packageManager `npm`, buildScript `build`, outputDirectory `.next`, rootDirectory `.`, and a short `message`. Then poll `hosting_get-deployment` until the build is completed, and check the live pages.

### Checks before and after publishing

- `npm run build` passes.
- Look at desktop (1280px) and mobile (375px). The menu collapses below 1024px; floating buttons give way to the bottom Call / WhatsApp / Book bar below 768px.
- Live pages return 200 and `/sitemap.xml` lists new routes.
- The Browser pane in some agent tools blocks the Google Maps embed on `/contact`; check it in a normal browser.

## 5. Rules agreed with the owner

- The firm name is written **RSA LAW**.
- Use the plural **Barristers, Solicitors & Notary Public**.
- Practice order: criminal, then real estate, then immigration.
- The header shows "Professional Corporation" under the logo.
- The hero heading is "Criminal Defence, Real Estate & Immigration Law", over the law library photo.
- The Zoom links page covers **Brampton only**.
- The footer credits "Website built and maintained by Trachea Inc." with a `nofollow` link.
- For large changes, show a local preview and get approval before publishing.
- Legal wording is for the lawyer to approve. Do not invent facts, results, testimonials or credentials.

## 6. Cautions

- **WordPress content can be overwritten.** The initial pages and posts were pushed by a script kept outside this repository, on the original developer's machine (`~/.hostinger/rsalaw.ca/mkcontent.py`). Running it again replaces edits made in WordPress admin. Check modification dates first, or edit in WordPress.
- **Images** are cached for a week. Give a replacement image a new file name.
- **Court Zoom details go stale.** They were copied on 4 December 2026 from public listings, and only some rooms could be checked against the [official Brampton court page](https://www.ontariocourts.ca/ocj/locations/brampton/). Re-check regularly and keep the warning on the page.
- **CMS HTML is rendered as is** (`components/WpPage.js`, `app/blog/[slug]/page.js`). Only trusted people should have WordPress logins; sanitizing it is a sensible improvement.
- **Analytics** is on (`GA_ID` in `lib/data.js`). Keep the Privacy Policy in step with any tracking change, and with the WhatsApp and map notices.
- `public/4479377737182c59bf1f67b1edb92d95.txt` is the IndexNow key file (public by design).
- Google Search Console is verified through a DNS TXT record. Do not remove it.

## 7. History

All built on 3 and 4 December 2026. `git log` has the code detail from the initial commit onward.

1. Chose Next.js with headless WordPress so the client can publish articles; built and launched on Hostinger.
2. Reordered focus to criminal, real estate, immigration; added Notary Public; updated the enquiry email; fixed footer spacing.
3. Added the Resources menu, Brampton court Zoom links, header subtitle and plural titles.
4. New library hero image, "RSA LAW" capitals, first SEO pass (metadata, share image, business schema, sitemap, www redirect, IndexNow).
5. Added the Brampton office address; verified Google Search Console.
6. Added service and matter pages with FAQs, Brampton wording, WhatsApp and call buttons, icons, map and scroll effects. Removed the draft notice from the legal pages after the lawyer's review.
7. Enabled Google Analytics, added the footer credit, compressed the portrait, added image caching and article schema.

## 8. Open items

Check these with the owner; some may be done by now.

- Send a test enquiry and confirm it arrives in the lawyer's inbox.
- Lawyer to read the service and matter pages, starter blog articles and bio.
- Confirm the notary service list, service area wording and office hours.
- Set up and verify a Google Business Profile with the same name, address and phone as the site.
- Search Console: submit the sitemap and request indexing of key pages.

## 9. Ideas for later

- Sanitize WordPress HTML on the server.
- Check PageSpeed Insights and fix anything flagged.
- More matter pages (including immigration) and regular articles.
- Client reviews, within Law Society of Ontario marketing rules.
- Move service page text into WordPress if the client wants to edit it.
