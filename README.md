# RSA LAW website ([rsalaw.ca](https://rsalaw.ca))

Law firm website for Sourabh Ahuja, Brampton, Ontario: criminal, real estate and immigration law, and notary services.

**Stack:** Next.js 16 (React 19, Node 22) front end, headless WordPress at `/cms` for articles, some pages and form delivery, hosted on Hostinger.

**Before making changes, read [Agent.md](Agent.md):** architecture, publishing steps, agreed rules, history and open items.

## Features

- Service and matter pages with FAQs and search engine data
- Appointment request and contact forms
- WhatsApp and call buttons, office map
- Blog managed in WordPress
- Brampton criminal court Zoom links
- Sitemap, share images, Google Analytics

## Run locally

```bash
npm install
npm run dev
```

Content is read from the live WordPress. Forms only work on the live site.

## Common edits

| What | Where |
|---|---|
| Phone, email, address, Analytics ID | `lib/data.js` |
| Service page text and FAQs | `lib/services.js` |
| Court Zoom details | `lib/zoom.js` |
| Home page text | `app/page.js` |
| Styles | `app/globals.css` |
| About, Services, Privacy, Terms, articles | WordPress admin: `/cms/wp-admin` |

## Publishing

Pushing to GitHub does not update the website. Follow the publishing steps in [Agent.md](Agent.md#4-working-on-it).

---

Website built and maintained by [Trachea Inc.](https://tracheainc.com)
