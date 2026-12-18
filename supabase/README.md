# TFN Main backend

This directory contains the database baseline and secure setup instructions for the dedicated TFN Main project.

## Project boundary

- Project name: `TFN Main`
- Project ref: `hqnamyyuidohqazaaord`
- Region: Mumbai (`ap-south-1`)
- Supabase organization plan at provisioning: Free
- Quoted recurring project cost at creation: $0/month
- The existing `TFNnewsApp` project is separate and must never be used for TFN Main.

## Applied database baseline

The `schema.sql` baseline has been applied to the dedicated project. It creates 33 public tables, 9 role types, scoped policies and RPCs. Supabase verification confirms:
- 33 public tables exist.
- RLS is enabled on all 33 public tables.
- No direct table grants are given to the `anon` role.
- Supabase Security Advisor returned no findings at the time of verification.

This is a verified baseline, not a completed backend. Add migration files to the repository for any subsequent DDL and keep the project schema and Git history in sync. Do not re-run the baseline against an already-initialized database.

## Browser keys

The app uses `tfn-config.js` with:
- Project URL
- Publishable key (`sb_publishable_...`)

A publishable key is intended for the browser and is safe to expose when RLS is correctly configured. Never expose a Supabase secret key or legacy service-role key. Rotate any privileged key immediately if it is accidentally placed in client code, a public repository, logs or chat.

## Authentication and first administrator

The browser supports passwordless email OTP/magic-link sign-in and loads the profile plus server-approved roles. The database bootstrap assigns only the open Startup Enthusiast role automatically. Restricted role access must be granted by the audited review function.

Before public testing:

1. In Supabase Dashboard → Authentication → URL Configuration, add the final Cloudflare Pages origin to **Site URL**.
2. Add the exact production callback, for example `https://YOUR-PROJECT.pages.dev/**`, and the local callback `http://localhost:4173/**` to **Redirect URLs**.
3. Configure custom SMTP. The default Supabase email service only sends to project-team addresses and is limited to 2 emails/hour. Resend offers a free tier, but its sending domain must be verified and configured as SMTP.
4. Bootstrap the first TFN Admin only after verifying the exact account email, using SQL Editor with the procedure below. Never grant admin from the browser.

```sql
insert into public.role_assignments (user_id, role_key, status, granted_by)
select id, 'tfn_admin', 'active', id
from auth.users
where lower(email) = lower('REPLACE_WITH_CONFIRMED_ADMIN_EMAIL')
  and email_confirmed_at is not null
on conflict (user_id, role_key, organization_id)
do update set status = 'active', granted_by = excluded.granted_by, granted_at = now(), revoked_at = null;
```

## Tables and trust boundaries

The baseline covers profiles, roles, applications, organizations, memberships, audit events, follows, connections, blocks, posts, comments, reactions, communities, memberships, events, registrations, waitlists, check-ins, opportunities, applications, conversations, participants, messages, context-transfer requests, Dating opt-in/interests/matches, notifications, reports, media assets and feature flags.

Important product boundaries:
- One member identity can have multiple separately approved roles.
- Enthusiasts may follow restricted-role accounts, but one-sided connection requests across open/restricted roles are blocked.
- Organization membership is distinct from personal role assignment.
- Dating is opt-in; mutual interest is required to match.
- Conversation context changes require the other participant's consent.
- Event attendance does not automatically create a connection.
- RLS is enabled on every public table. Data API grants are made to authenticated users only.

## Remaining integration work

Feeds, discovery, connection flows, event registration, opportunities, messaging, Dating, media storage, admin review UIs, notification delivery and analytics still need to be connected to real data and verified with pgTAP/acceptance tests. Do not treat the product as production-ready until these checks are complete.
