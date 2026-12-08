# New Born Again Ministry Trust — website package

## Included
- `index.html`: responsive public website
- `styles.css`, `script.js`: design and mobile navigation
- `assets/trust-logo.png`: the exact logo supplied by the Trust
- `privacy.html`: starter privacy policy (review before publishing)
- `admin.html`, `admin.js`, `admin-config.js`: Supabase Auth login and donation-record viewer
- `supabase/schema.sql`: initial database tables and row-level security policies

## Trust contact details already added
- Email: vk612690@gmail.com
- Phone: +91 95237 96601
- Location: Khagaria, Bihar, India

## Important status
This is a prepared website project, NOT a live website yet.
The public Donate section currently asks donors to contact the Trust. It does not accept payments.
The admin dashboard will work only after a Supabase project, an administrator account, database schema, and project URL/public anon key are configured.
No admin password or payment credentials are embedded in this package.

## Low-cost publishing plan (mobile browser)
1. Create/sign in to GitHub and create a repository named `newborn-ministry-website`.
2. Upload the contents of this folder (including the `assets` and `supabase` folders) to the repository root.
3. Sign in to Vercel, import that repository, and deploy as a static site (no build command; output directory is `.`).
4. After purchasing the domain, add it in Vercel Project Settings > Domains and copy the exact DNS records shown by Vercel into GoDaddy.

## Supabase setup (admin and records)
1. Create a Supabase project.
2. Open SQL Editor and run `supabase/schema.sql`.
3. In Authentication settings, disable public sign-ups.
4. Create one admin user in Authentication > Users.
5. Copy that user's UUID and add a row to `public.admin_users` using the SQL editor:
   `insert into public.admin_users (user_id) values ('PASTE-ADMIN-USER-UUID');`
6. Copy the Supabase Project URL and anon/public key into `admin-config.js`.
7. Deploy the updated files again.
8. Open `/admin.html` and sign in using the admin account.

## Payment and legal safeguards
- Do not publish UPI QR or bank details until the Trust confirms the account holder and details.
- Do not treat a donor clicking "I have paid" as proof of payment.
- Before accepting online payments, select a payment provider, complete its onboarding/KYC, and implement server-side payment verification/webhooks. Never put secret API keys in browser code.
- Verify the Trust's eligibility for domestic and foreign contributions. FCRA rules apply to foreign contributions in India; do not solicit or accept foreign contributions unless legally permitted.
- Have the Trust review its privacy policy, accounting, receipts, and statutory disclosures before launch.


UPLOAD NOTE: Select all files in this folder and upload them together to the root of your GitHub repository. All files are intentionally in one folder for easy mobile upload.
