# TFN Main — production readiness

## Delivered

- Eight role-specific workspace navigation systems and the 33-view static frontend preview.
- Shared shell for identity, search, profile entry point, notifications, events, communities and messages.
- Preview-mode workflows for product areas whose live services are not yet connected.
- Live signed-in data for the social feed, discoverable member directory, follows, comments, reactions, connection requests, event registrations/waitlists, community membership, opportunity applications and participant-scoped professional/social messaging.
- Live role-application submission, TFN Admin review queue and audited approve/reject actions. E-Cell requests require a verified institution and supporting evidence, enforced in the browser and by a database trigger.
- Feed tabs for For You, Following and Latest; live workspace counts are sourced from data visible to the signed-in member rather than illustrative sample metrics.
- Live member data is not written to browser localStorage; preview mode remains isolated after sign-out.
- Mobile- and tablet-responsive layout with a refreshed type scale, spacing system, stronger card hierarchy, and accessible minimum action sizes.
- Official supplied TFN master wordmark and white-on-dark variant, matching terminal-dot underline, favicon, installable web-app manifest, social metadata and skip-to-content navigation.
- Shared-home recommendations now apply the same follow/connect role restrictions as Discover.
- Authenticated profile edits persist to the dedicated TFN Main profile row; unauthenticated preview edits remain browser-local.
- A dedicated Supabase project for TFN Main in Mumbai (`ap-south-1`), separate from TFN News.
- Applied database baseline: 33 public tables, 9 role types and RLS on all 33 public tables.
- Authenticated users receive only the default Startup Enthusiast role at signup; restricted roles are server-approved.
- The browser uses a Supabase URL and publishable key only. No service-role/secret key is exposed.
- Cloudflare Pages deployment instructions and baseline security headers.

## Verified on the dedicated Supabase project

- Database status: healthy.
- Database engine: PostgreSQL 17.
- 33 public tables created.
- 33/33 public tables have RLS enabled.
- The `anon` role has no direct table grants.
- Supabase Security Advisor: no current findings.
- Supabase health checks: no current findings.
- Supabase performance checks: no warning-level findings. Informational unindexed-FK notices remain and can be addressed as query patterns are validated.

## Still not production-ready

- The Cloudflare Pages project has not yet been created; there is no public app URL.
- Supabase's default email sender is not suitable for public onboarding. Configure custom SMTP and verify delivery to non-team addresses.
- First TFN Admin has not been bootstrapped. Do this only after the account email is verified and confirmed.
- No pgTAP test suite or adversarial multi-user RLS acceptance suite has been run.
- Dating matching and interest, notifications, startup/Launchpad listings, media uploads, moderation/reporting, organization onboarding and broader admin analytics remain preview-only or incomplete. Event creation and opportunity/community proposals are submitted for review but do not become public until approved.
- No production moderation operations, rate limits, Turnstile checks, push notifications, payment flows or backup/restore procedures have been fully exercised.
- Signed-in multi-user end-to-end tests have not yet exercised every flow against independently permissioned accounts.
- No full cross-browser/mobile visual QA or E2E tests against a deployed production URL have been completed. GitHub Actions verifies structure, route rendering, syntax and role/permission regressions, but does not replace device-by-device visual review.

## Release gate

Do not invite real members until Cloudflare Pages is deployed, Auth redirects and custom SMTP are configured, the first admin is securely bootstrapped, critical RLS tests pass for multiple user roles, and every live screen has been checked for real persistence and appropriate permissions.

The free-tier stack is suitable for a controlled MVP and pilot, not a production SLA. Supabase Free can pause after inactivity and does not provide automatic database backups. Review [the deployment/free-tier guide](../DEPLOYMENT.md) and [the backend setup notes](../supabase/README.md) before public testing.
