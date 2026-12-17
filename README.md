# ESpool — European Swimming Pool Design & Construction

Modern, responsive one-page site for **ESpool**, built specifically for zero-cost deployment on the **Vercel Hobby (Free) Plan**.

## Tech Stack (Optimized for Vercel Free Plan)

- **Next.js 15 (App Router) + TypeScript** — Native Vercel framework with automatic edge caching, responsive image optimization (`next/image`), and serverless API routes.
- **Tailwind CSS v4** — Implements the exact **ESpool UI Kit** color palette (`#07358B`, `#F0F5FF`, `#FF8000`, `#07142B`, `#FFB700`), button states (`Normal`, `Hover`, `Disable`), form validation badges, and responsive typography (`Raleway` headings + `Gotham Pro` / `Montserrat` body copy across `Desktop`, `1024px`, `768px`, and `360px` breakpoints).
- **Analytics (Dual Integration + EU Consent Mode v2)**:
  1. **Google Analytics 4 (`@next/third-parties/google`)** with custom funnel events (`cta_click`, `generate_lead`, `portfolio_navigate`, `testimonial_navigate`, `language_switch`) and GDPR Consent Mode v2 banner.
  2. **Vercel Web Analytics & Speed Insights (`@vercel/analytics`, `@vercel/speed-insights`)** — Works automatically on Vercel's free plan.
- **Multi-language EU Support** — Built-in switcher for **English (`En`)**, **Belarusian (`Be`)**, **German (`De`)**, **Polish (`Pl`)**, and **Spanish (`Es`)**.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Deploying to Vercel (Free Plan)

1. Push this repository to GitHub / GitLab / Bitbucket (or run `npx vercel`).
2. Import the project at [vercel.com/new](https://vercel.com/new) — Vercel auto-detects Next.js with zero configuration required.
3. In **Vercel Project Settings → Environment Variables**, add:
   - `NEXT_PUBLIC_GA_MEASUREMENT_ID` = `G-XXXXXXXXXX` (your Google Analytics 4 Measurement ID)
   - Order delivery (set at least one, otherwise the forms return an error so no order is silently lost):
     - `RESEND_API_KEY` = your [Resend](https://resend.com/api-keys) API key — emails every "Order now" / contact form submission.
     - `LEAD_WEBHOOK_URL` = `https://...` (optional HTTPS webhook into your CRM/Slack).
   - `ORDER_EMAIL_TO` = inbox that receives order emails (comma-separate several). Defaults to `andreyavsz@gmail.com`; change it here and redeploy to send orders elsewhere.
   - `ORDER_EMAIL_FROM` = sender, e.g. `ESpool <orders@your-domain.com>`, on a domain verified in Resend. Without a verified domain Resend's default `onboarding@resend.dev` sender only delivers to the Resend account owner's own email address.
4. Enable **Web Analytics** and **Speed Insights** under the **Analytics** tab in your Vercel dashboard.
