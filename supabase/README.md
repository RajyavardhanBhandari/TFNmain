# TFN Main backend foundation

This folder contains the first-pass relational backend model for TFN Main. It is a separate product and database from TFN News.

## Non-negotiable environment boundary

- Apply this SQL only to a new, dedicated TFN Main Supabase project.
- Never apply it to the existing TFNnewsApp project.
- The file is a version-controlled schema draft, not an applied migration. No dedicated TFN Main project is connected yet.
- Do not use a browser/service-role secret in the client. Only the project URL and publishable key belong in tfn-config.js.
- Before public launch, have a database engineer review the SQL and security model, run the migration on a fresh project, and run the acceptance/security tests.

## Create the first migration

From the repository root, after configuring the Supabase CLI for the dedicated project:

\`\`\`sh
supabase init
supabase link --project-ref YOUR_TFN_MAIN_PROJECT_REF
supabase migration new tfn_main_core
\`\`\`

Copy the reviewed contents of schema.sql into the newly created migration file. Do not invent or reuse a migration timestamp. Apply only after reviewing the SQL and confirming the linked ref is the new TFN Main project:

\`\`\`sh
supabase db push
supabase test db
\`\`\`

Review Supabase Security Advisor and Performance Advisor after migration. Add automated pgTAP tests for the acceptance cases in docs/BACKEND_IMPLEMENTATION_PLAN.md before beta.

## Identity and first administrator

- Configure Supabase Auth email OTP/magic links.
- Add the deployed app origin and local test origin to the Auth redirect allow-list.
- The auth trigger creates a profile and only the open Startup Enthusiast assignment.
- Restricted roles are granted only after a TFN Admin reviews an application. The app does not accept roles from editable user metadata.
- Bootstrap the first TFN Admin only through a trusted SQL Editor session, after verifying the identity and email. Replace the placeholder with the founder/admin's exact confirmed email:

\`\`\`sql
insert into public.role_assignments (user_id, role_key, status, granted_by)
select id, 'tfn_admin', 'active', id
from auth.users
where lower(email) = lower('REPLACE_WITH_CONFIRMED_ADMIN_EMAIL')
  and email_confirmed_at is not null
on conflict (user_id, role_key, organization_id)
do update set status = 'active', granted_by = excluded.granted_by, granted_at = now(), revoked_at = null;
\`\`\`

Do not seed TFN Admin for all accounts or grant admin through browser UI. Record the bootstrap in your deployment/audit log. Subsequent role changes must use the audited review RPC.

## Implemented data/security foundations

- A single person identity with multiple approved role assignments.
- Organizations with distinct memberships and owner bootstrap.
- Restricted role applications, with E-Cell applications requiring an institution and supporting evidence.
- Follow, connection request, accepted connection and block tables kept separate.
- Social posts/comments/reactions with role and visibility checks.
- Communities, events, opportunities and private applications.
- Participant-only messages and explicit social/professional/Dating conversation contexts.
- Dating opt-in and reciprocal interest before matches.
- Mutual-consent conversation context transfer.
- Notifications, reports, media ownership and audit events.
- RLS enabled on every public table, least-privilege grants and admin-only review-state changes.

## Browser configuration

1. Create the dedicated project and configure Auth as described above.
2. Set supabaseUrl and supabasePublishableKey in tfn-config.js.
3. Never commit keys for a production account to a public repo. Use the intended public publishable key only; it must not confer privileged database access.
4. Confirm the sign-in redirect returns to the correct deployed app origin.

## Current integration boundary

The browser currently supports passwordless sign-in and loading the authenticated profile plus server-approved workspace roles. The remaining feeds, people search, applications, events, messaging, dating, media, admin and analytics screens remain labelled preview content until each surface is connected to these APIs and tested with real authenticated users. This is not a production launch or a completed backend deployment.
