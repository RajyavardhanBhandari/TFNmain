# TFN Main — Production readiness

## Delivered in this branch

- Eight role-specific workspace navigation systems and home dashboard variants.
- Shared shell for identity, search, profile entry point, notifications, events, communities and messages.
- Social, Discover, Connect, Match, Launchpad, Communities, Events, Opportunities, Messages, Founder Toolkit, profile, startup profile, Live, Ask TFN, Settings, and a planned TFN Learning surface.
- Startup Enthusiast follow-vs-connect restrictions in Discover and shared suggestions.
- Browser-local preview workflows for follows, connection state, public comments, RSVP, custom event drafts, opportunity drafts, community proposals, Launchpad submissions, role requests, application interest, admin review, conversation block/report and Dating inbox visibility.
- Mobile responsive layout and a responsive shared shell.
- Automated static and render smoke checks.

## Not production-ready

- Recovery, MFA, account deletion and complete session-management UX. Passwordless email sign-in and profile/approved-role bootstrap are scaffolded on the backend foundation branch but remain unconfigured until a dedicated project is created.
- Database/API persistence or multi-user synchronization.
- Production-wide server-side role, organization and membership authorization coverage. Core RLS policies, org ownership and review protections are drafted; they are not yet applied or live.
- Actual connection request acceptance and warm introductions.
- Real-time messaging, moderation, push/email notifications and file attachments.
- Live dating/professional matching and mutual context transfer.
- Actual event publishing, capacity reconciliation, waitlist promotion, QR generation/validation, reminder delivery and attendee privacy enforcement.
- Production opportunity/application review and private attachments.
- Organization onboarding, ownership validation and team permissions.
- Media upload/storage, AI services, billing, analytics and admin operations.
- A separate TFN Main backend project and deployment target. Neither is configured yet.

## Verification completed

- JavaScript syntax validation.
- CSS brace-balance validation.
- Render smoke tests for all eight roles.
- Render smoke tests for 33 app views with no undefined output.
- Permission-render test: Startup Enthusiast can follow a restricted profile but does not see direct Connect controls in Discover or the shared suggestions rail.
- Dating inbox visibility test: sample dating conversations stay hidden while Dating is disabled.

These tests validate the front-end preview. They do not replace a browser-based end-to-end test against authenticated services.


## Backend foundation branch status

- Added a 33-table database schema draft with row-level security enabled for every public table.
- Added role bootstrap, admin-reviewed role assignment RPC, organization owner and invitation policies, connection, event registration, conversation and Dating/context-transfer RPC foundations.
- Added passwordless email Auth scaffolding and an approved-role workspace bridge in the frontend.
- Added backend structure/security-boundary CI checks.

These are repository changes only. No database migration has been applied, no TFN Main project keys are configured, and all content modules except identity remain preview-only. Production readiness must be re-evaluated after the migration is applied, SQL tests/advisors pass, content APIs are wired, and authenticated end-to-end security tests succeed.
