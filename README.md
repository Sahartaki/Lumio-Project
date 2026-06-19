# Lumio

Personal brand & AI consulting site — bilingual (fa/en), Supabase-backed booking and
payments, deployed on Vercel.

## Stack

- Next.js 16 (App Router) + TypeScript + Tailwind CSS
- next-intl (Persian default/RTL + English/LTR)
- Supabase (Postgres, Auth, RLS)
- Zarinpal (IRR) + Stripe (USD) payments
- Resend (booking confirmation email, optional)

## 1. Local setup

```bash
npm install
cp .env.example .env.local   # fill in the values below
npm run dev
```

The site runs fine with an empty `.env.local` — Supabase-backed features (auth,
booking, admin) just no-op until configured.

## 2. Create the Supabase project

1. Create a project at [supabase.com](https://supabase.com/dashboard).
2. In **Project Settings → API**, copy the values into `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (keep this secret — server-only, never exposed to the browser)
3. Open the **SQL Editor** and run `supabase/migrations/0001_init.sql` once. This creates
   `profiles`, `services` (seeded with the consulting service), `availability_slots`,
   `bookings`, and `payments`, plus RLS policies.
4. Restart `npm run dev` after editing `.env.local`.

### Making yourself an admin

After signing up through the site once, promote your account in the SQL Editor:

```sql
update public.profiles set role = 'admin' where id =
  (select id from auth.users where email = 'you@example.com');
```

Admin panel lives at `/fa/admin` (or `/en/admin`) — add bookable slots under
**Availability** before the consulting page will show anything to book.

## 3. Payments

### Zarinpal (IRR)

1. Get a merchant ID from [zarinpal.com](https://www.zarinpal.com).
2. Set `ZARINPAL_MERCHANT_ID` in `.env.local`.
3. Leave `ZARINPAL_SANDBOX=true` while testing — switch to `false` once the merchant
   account is approved for live payments.

### Stripe (USD)

1. Create a [Stripe](https://dashboard.stripe.com) account; start in test mode.
2. Set `STRIPE_SECRET_KEY` and `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` from **Developers → API keys**.
3. For local webhook testing, run `stripe listen --forward-to localhost:3000/api/payments/stripe/webhook`
   and put the printed signing secret in `STRIPE_WEBHOOK_SECRET`.
4. In production, add a webhook endpoint in the Stripe dashboard pointing to
   `https://<your-domain>/api/payments/stripe/webhook` for the `checkout.session.completed` event.

## 4. Email (optional)

Set `RESEND_API_KEY` and `RESEND_FROM_EMAIL` (from [resend.com](https://resend.com)) to send
booking confirmation emails. Without these, bookings still work — the email step is skipped.

## 5. Deploy to Vercel

1. Push this repo to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new).
3. Add all variables from `.env.example` in **Project Settings → Environment Variables**
   (set `NEXT_PUBLIC_SITE_URL` to your Vercel URL, e.g. `https://lumio.vercel.app`).
4. Deploy. Add the Stripe webhook and Zarinpal merchant callback URL (already wired to
   `NEXT_PUBLIC_SITE_URL`) once the domain is live.

## Project structure

- `src/app/[locale]/` — all localized pages (marketing, auth, dashboard, booking, admin)
- `src/app/api/payments/` — Zarinpal callback + Stripe webhook route handlers
- `src/lib/payments/` — payment provider abstraction (`zarinpal.ts`, `stripe.ts`, `finalize.ts`)
- `src/lib/supabase/` — browser/server/admin Supabase clients + types
- `messages/` — fa/en translation strings
- `supabase/migrations/` — SQL schema
