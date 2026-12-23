# Acto Snug Website

Replacement site for `https://actosnug.com/`, built with Next.js (App Router), TypeScript, Tailwind CSS v4, Framer Motion, and `@astryxdesign/core`.

All archived WordPress copy, links, and media live inside `/content` and `/public/images` so nothing depends on the old WordPress server.

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Contact & Enquiry forms

Both `/contact/` and `/enquiry/` currently validate inputs and open a prefilled **WhatsApp** message to `+91 6207890190` (with an inline **Open WhatsApp** link and **Copy** fallback). Email delivery is currently disabled; the server-side Resend routes (`/api/contact/` and `/api/enquiry/`) remain in the repo if you want to enable email later by adding these variables in `.env.local` (and in Vercel):

- `RESEND_API_KEY` — API key from Resend
- `CONTACT_TO_EMAIL` — receiving email address for queries & enquiries
- `CONTACT_FROM_EMAIL` — verified sender address (e.g. `Acto Snug <noreply@actosnug.com>`)
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` — optional Cloudflare Turnstile keys
- `NEXT_PUBLIC_GA_MEASUREMENT_ID` — optional (old site used `G-BQR6J0TJLC`)

Until `RESEND_API_KEY` and `CONTACT_TO_EMAIL` are configured, submissions return an honest HTTP `503` message pointing visitors to call `+91 6207890190` or chat on WhatsApp.

## Editing content

- Shared navigation, phone, WhatsApp, Google Drive sample folders, YouTube playlists, and socials: `src/data/site.ts`
- All photos, dimensions, alt text, and couple testimonial pairings: `src/data/media.ts`
- Page wording, FAQs, event types, and services: `src/data/pages.ts`
- Verbatim original WordPress snapshots: `content/`
- Copy edits log: `CHANGES.md`

## Interactive Hairline figure

The standalone `Invite` folio figure is at `hairline/hairline-invite.html` (source: `hairline/invite.js`) and served at `/hairline-invite.html` (`public/hairline-invite.html`).

## 301 Redirects

Configured in `next.config.ts`:

- `/home/` → `/`
- `/our-services/` → `/`
- `/gallery/` → `/gallery-2/`
- `/blog/` → `/`
- `/2020/02/23/hello-world/` → `/`

## Build & Verify

```bash
npm run lint
npm run build
```
