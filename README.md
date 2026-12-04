# RSA Law website (rsalaw.ca)
Next.js (React on Node.js) front end, headless WordPress at https://rsalaw.ca/cms for articles and pages.

- Edit articles and the About, Services, Privacy and Terms pages: https://rsalaw.ca/cms/wp-admin
- Phone, email, practice areas and their service lists: `lib/data.js` (the Services page text is edited in WordPress). Home page text: `app/page.js`. Styles: `app/globals.css`.
- Enquiry recipient: WordPress plugin `cf7-headless-spamguard`.
- Run locally: `npm install`, then `npm run dev` (forms only work on the live site).
- This folder is a copy of the deployed source (original: `~/.hostinger/rsalaw.ca/src`). Redeploy after changes.
