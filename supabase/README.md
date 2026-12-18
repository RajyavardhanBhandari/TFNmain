# TFN Main backend foundation

This folder contains the first-pass relational model for TFN Main. It is separate from TFN News.

## Important boundary

- Apply this schema only to a new, dedicated TFN Main Supabase project.
- Never apply it to the existing TFNnewsApp project.
- This file is a reviewed implementation draft, not a live migration: this repository does not yet have an approved TFN Main project or project-specific migration history.
- Before applying, create a migration with the Supabase CLI (\`supabase migration new tfn_main_core\`) and copy the reviewed contents of \`schema.sql\` into the generated migration. Do not invent or reuse a timestamp.
- After applying, run \`supabase test db\`, inspect the security/performance advisors and execute the acceptance scenarios in the backend implementation plan.

## Included foundations

- Auth user bootstrap creates a profile and only the open Startup Enthusiast role.
- Restricted role assignments are granted only through admin-reviewed applications.
- Organization membership is separate from personal roles.
- Follows are distinct from accepted connections; blocking overrides relationship operations.
- Public/member/connection/role-scoped posts have database-level access policies.
- Communities, events, opportunities, applications, notifications, reports and media ownership have RLS.
- Event registration is transactional and capacity-aware, with a waitlist path.
- Conversation access is participant-only; conversation creation and context-transfer actions use server-checked RPCs.
- Dating profiles are opt-in; matches require reciprocal interest; context transfer requires the other participant's approval.
- Sensitive role reviews, Dating matches and context transfers append audit events.

## Configuration

1. Create a dedicated project in the approved Supabase organization and region.
2. Enable email magic links/OTP and set exact application redirect URLs.
3. Configure the browser publishable key and project URL in \`tfn-config.js\`.
4. Never place a secret/service-role key in browser code or repository history.
5. Apply the generated migration, then run RLS tests and security advisors.
6. Connect the remaining social, events, opportunities, messaging, matching and admin surfaces to these tables/RPCs before public launch.

The frontend helper currently supports passwordless email sign-in and account/approved-role loading. Other feature surfaces remain preview-only until their APIs are connected and tested in a real project.
