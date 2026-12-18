# TFN Main — production readiness

## Delivered

- Eight role-specific workspace navigation systems and the 33-view static frontend preview.
- Shared shell for identity, search, profile entry point, notifications, events, communities and messages.
- Preview-mode workflows for product areas whose live services are not yet connected.
- Live signed-in data for the social feed, discoverable member directory, follows, comments, reactions, connection requests, event registrations/waitlists, community membership, opportunity applications and participant-scoped professional/social messaging.
- Live role-application submission, TFN Admin review queue and audited approve/reject actions. E-Cell requests require a verified institution and supporting evidence, enforced in the browser and by a database trigger.
- Live in-app notifications for connection requests and responses, post comments/reactions, direct messages, event registration/waitlist, opportunity applications, community joins and Launchpad review outcomes. Members can mark notifications read and set category preferences that are enforced by database triggers.
- Dating is opt-in with a separate profile, discoverable-profile lookup, mutual-interest matching and Dating-context message entry after a match. Dating data remains in separate tables from professional profile and feed data.
- Member blocking and private reporting for posts and messages; TFN Admin can triage reports through an RLS-protected, audited review workflow.
- Live Launchpad startup/product submissions enter `pending_review`; TFN Admin can approve or reject submissions, with status changes recorded in audit events and notifications.
- Feed tabs for For You, Following and Latest; live workspace counts are sourced from data visible to the signed-in member rather than illustrative sample metrics.
- Live member data is not written to browser localStorage; preview mode remains isolated after sign-out.
- Mobile- and tablet-responsive layout with a refreshed type scale, spacing system, stronger card hierarchy, and accessible minimum action sizes.
- TFN Stories rail with animated starter stories, Pexels-linked video previews, and signed-in member clip uploads to a private Supabase bucket. The production storage migration is prepared in this branch; shared uploads remain unavailable on the live site until it is applied.
- Official supplied TFN master wordmark and white-on-dark variant, matching terminal-dot underline, favicon, installable web-app manifest, social metadata and skip-to-content navigation.
- Shared-home recommendations now apply the same follow/connect role restrictions as Discover.
- Authenticated profile edits persist to the dedicated TFN Main profile row; unauthenticated preview edits remain browser-local.
- A dedicated Supabase project for TFN Main in Mumbai (`ap-south-1`), separate from TFN News.
- Applied database baseline plus live feature migrations: 35 public tables, 9 role types and RLS on all 35 public tables.
- Authenticated users receive only the default Startup Enthusiast role at signup; restricted roles are server-approved.
- The browser uses a Supabase URL and publishable key only. No service-role/secret key is exposed.
- Cloudflare Pages deployment instructions and baseline security headers.

## Verified on the dedicated Supabase project

- Database status: healthy.
- Database engine: PostgreSQL 17.
- 35 public tables created after live feature migrations.
- 35/35 public tables have RLS enabled.
- The `anon` role has no direct table grants.
- Supabase Security Advisor: no current security findings after the report-review RPC was moved behind a non-exposed security-definer helper and a security-invoker public wrapper.
- Supabase health checks: no current findings.
- Supabase performance checks: no warning-level findings. Informational unindexed-FK notices remain and can be addressed as query patterns are validated.

## Still not production-ready

- The Cloudflare Pages project has not yet been created; there is no public app URL.
- Supabase's default email sender is not suitable for public onboarding. Configure custom SMTP and verify delivery to non-team addresses.
- First TFN Admin has not been bootstrapped. Do this only after the account email is verified and confirmed.
- No pgTAP test suite or adversarial multi-user RLS acceptance suite has been run.
- User-generated image attachments and non-Story file uploads are not connected to Supabase Storage. Email digest delivery is not implemented; the UI now labels it as a saved future preference rather than implying email is sent. Push notifications/realtime subscriptions are not implemented. Dating still needs richer preference controls, profile photos and deeper consent/device QA. Content moderation currently records and reviews reports but does not provide a full content takedown/appeals workflow. Organization onboarding/verification and broader admin analytics remain incomplete. Event creation and opportunity/community proposals are submitted for review but still need a complete member-facing submission-status tracker.
- No production email/push delivery, rate limits, Turnstile checks, payment flows or backup/restore procedures have been fully exercised. Notification rows and moderation/Launchpad actions are database-backed, but need real-account end-to-end verification.
- Signed-in multi-user end-to-end tests have not yet exercised every flow against independently permissioned accounts.
- No full cross-browser/mobile visual QA or E2E tests against a deployed production URL have been completed. GitHub Actions verifies structure, route rendering, syntax and role/permission regressions, but does not replace device-by-device visual review.

## Release gate

Do not invite real members until Cloudflare Pages is deployed, Auth redirects and custom SMTP are configured, the first admin is securely bootstrapped, critical RLS tests pass for multiple user roles, and every live screen has been checked for real persistence and appropriate permissions.

The free-tier stack is suitable for a controlled MVP and pilot, not a production SLA. Supabase Free can pause after inactivity and does not provide automatic database backups. Review [the deployment/free-tier guide](../DEPLOYMENT.md) and [the backend setup notes](../supabase/README.md) before public testing.
