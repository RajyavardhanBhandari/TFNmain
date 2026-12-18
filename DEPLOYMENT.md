# TFN Main deployment and free-tier plan

## Recommended $0 starting stack

| Layer | Service | Use |
|---|---|---|
| Static app hosting + global CDN | Cloudflare Pages Free | Serve the static TFN Main front end. No application server is needed for the current static UI. |
| PostgreSQL + Auth + RLS | Supabase Free | Primary database, authentication and future realtime APIs. Keep this separate from TFN News. |
| Code + CI | GitHub Free | Public repository, pull requests and CI. Standard Actions runners are free for public repositories. |
| Bot protection | Cloudflare Turnstile Free | Add to sign-up, role applications and public forms before broad launch. |
| Transactional email | Resend Free | Custom SMTP for Supabase Auth after verifying a sending domain. |
| Product analytics (later) | PostHog Free | Add after consent, privacy filters and production API flows are ready. |
| User-uploaded media (later) | Cloudflare R2 Free allowance | Move large public assets here when needed; keep authorization and metadata in the app/database. |

Avoid introducing Cloudflare D1 or KV as a second source of truth while Supabase Postgres is already the primary database. Cloudflare Workers can be added later for small server-side endpoints, webhooks or R2 signing. Do not put privileged Supabase keys in static app code.

## Publish with Cloudflare Pages

The repository is a plain static site; no bundler or build step is required.

1. Sign in to Cloudflare and open **Workers & Pages → Create → Pages → Connect to Git**.
2. Choose the `RajyavardhanBhandari/TFNmain` GitHub repository.
3. Set production branch to `main`.
4. Set the root directory to `/` (repository root).
5. Leave the build command empty.
6. Set the build output directory to `.`.
7. Deploy. Cloudflare will create a `*.pages.dev` address.
8. Open the URL and verify static assets load, then test the sign-in button.

The repository includes a Pages `_headers` file for baseline browser security headers. HTTPS and edge delivery are supplied by Cloudflare Pages.

## Connect Auth redirects

After the Pages URL exists, open Supabase Dashboard → Authentication → URL Configuration:

- Set **Site URL** to the exact production `https://YOUR-PROJECT.pages.dev` origin.
- Add `https://YOUR-PROJECT.pages.dev/**` to Redirect URLs.
- Add `http://localhost:4173/**` for local development.
- Add only the preview domains you actually use. Avoid a broad wildcard for all Pages projects.

Supabase Auth's built-in email provider is for evaluation only: it only sends to addresses on the Supabase project team and is currently limited to 2 emails/hour. Configure custom SMTP before inviting the public. Resend's free plan advertises 3,000 emails/month and 100/day; it requires a verified sending domain and correct DNS records. Email delivery limits and free plan terms can change.

## Current free-tier ceilings to monitor

The documented limits below are vendor plan allowances, not guarantees of uptime or production suitability. Free plans can change.

- **Supabase Free:** $0; 500 MB database per project; 50,000 monthly active users; 5 GB egress plus 5 GB cached egress; 1 GB file storage. Projects can pause after 1 week of inactivity. No automatic backups on the free plan.
- **Cloudflare Pages Free:** up to 500 builds/month, one concurrent build, 100 custom domains per project, and 30-day deployment retention (the 100 most recent deployments remain available).
- **Cloudflare Workers Free:** 100,000 requests/day, 10 ms CPU per request and 50 subrequests per invocation. Use only for lightweight APIs; do not run expensive AI or long-running jobs here.
- **Cloudflare R2 Free allowance:** 10 GB-month standard storage, 1 million Class A operations/month, 10 million Class B operations/month, and free internet egress.
- **Cloudflare Turnstile Free:** up to 20 widgets and unlimited challenges/verification requests.
- **Resend Free:** 3,000 emails/month, capped at 100/day.
- **PostHog Free:** 1 million analytics events/month and 5,000 session replays/month; set product-specific billing limits to prevent accidental charges.
- **GitHub Actions:** standard runner usage is free for public repositories. Private repositories have plan-specific monthly limits.

## Go-live checklist

- [ ] Create the Cloudflare Pages project and record its `pages.dev` URL.
- [ ] Set the Auth Site URL and Redirect URLs in Supabase.
- [ ] Verify a real sign-in flow using an email outside the Supabase organization team after SMTP is configured.
- [ ] Bootstrap the first TFN Admin securely.
- [ ] Add pgTAP/RLS acceptance tests for each table and RPC.
- [ ] Connect each UI surface to authenticated APIs and remove sample personal data from production.
- [ ] Add moderation/report review and rate limits.
- [ ] Add Turnstile to public forms.
- [ ] Configure backups and monitoring before onboarding real users.
- [ ] Set alerts for database size, egress, storage and email usage.

## Important limitations

A free stack is suitable for a controlled MVP, pilot and early product validation. It is not equivalent to a production SLA: Supabase Free can pause after inactivity and has no automatic database backups. Upgrade when users depend on continuous availability, backups, higher database capacity or support. Domain registration/renewal, paid email beyond quota, and any optional third-party services are separate costs.
