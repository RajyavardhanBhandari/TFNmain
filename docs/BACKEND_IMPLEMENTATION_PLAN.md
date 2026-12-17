# TFN Main — Production backend implementation plan

## Current backend status

No TFN Main backend project is configured in this repository. The available active Supabase project in the connected account is identified as TFN News, which is a separate product and must not be reused for TFN Main data. No Supabase project, schema, key, or secret has been created or changed for this work.

The front-end currently stores demo state in browser local storage. The following is the recommended backend contract for a separate TFN Main environment.

## Core identity and authorization model

A person has one account and one personal profile. Role assignments and organization memberships are separate, verified records. A person can hold more than one approved role and can belong to more than one organization.

Never trust a role, verification flag, organization membership, admin flag, or permission sent by the browser. All privileged decisions must be derived on the server from verified role-assignment and membership records. User-editable profile metadata must never be used as an authorization source.

Recommended tables:

| Area | Tables | Purpose |
|---|---|---|
| Identity | `profiles`, `profile_preferences` | Person identity, biography, education, experience, profile visibility |
| Roles | `role_types`, `role_applications`, `role_assignments`, `role_reviews` | Applications, approval status, active role grants and audit |
| Organizations | `organizations`, `organization_memberships`, `organization_invitations` | Verified institutions, team membership, role within an organization |
| Network | `follows`, `connection_requests`, `connections`, `blocks` | Follow graph, connection lifecycle, blocking |
| Social | `posts`, `post_comments`, `post_reactions`, `polls`, `poll_votes` | Public and role-scoped conversations |
| Launchpad | `startup_profiles`, `startup_memberships`, `launchpad_listings` | Startup identity and founder-managed showcase |
| Communities | `communities`, `community_memberships`, `community_moderators` | Membership, public/private spaces and administration |
| Opportunities | `opportunities`, `opportunity_applications`, `application_reviews` | Jobs, funding, programs, open calls and applications |
| Events | `events`, `event_registrations`, `event_waitlist_entries`, `event_checkins` | Event lifecycle, capacity, waitlist and verifiable attendance |
| Messaging | `conversations`, `conversation_participants`, `messages`, `conversation_context_requests` | Shared transport with participant-only access and explicit context |
| Match | `dating_profiles`, `match_preferences`, `match_interests`, `matches` | Separate romantic and professional discovery |
| Safety | `reports`, `moderation_actions`, `audit_events` | Member reports, admin decisions and immutable event history |
| Platform | `notifications`, `media_assets`, `feature_flags` | Delivery preferences, uploaded media and controlled rollouts |

## Role policy matrix

### Open access

Startup Enthusiasts can self-register, complete a personal profile, follow publicly discoverable accounts, read public content, comment where comments are enabled, join open communities and discover public events.

They must not be able to create direct connection requests or start a direct conversation with restricted-role accounts. This is a server rule, not only a hidden button.

### Restricted access

Founder, Investor / VC, Incubator, E-Cell, Organization and other privileged role assignments require invitation or application plus TFN review according to policy. E-Cell access requires institution affiliation verification. Organization ownership and administrator access require institutional evidence and explicit membership assignment.

### Shared role model

One account can have multiple approved roles and organization affiliations. Switching workspaces only changes the active product context. It must never grant the selected role. The server checks the active, approved role for every privileged operation.

## Important workflow rules

### Social and network

- A follow is not a connection.
- A connection request has pending, accepted, declined, withdrawn and blocked states.
- Public comments follow the post's visibility policy.
- A block overrides follow, connection, message and match discovery.
- Co-attendance or shared membership never automatically creates a relationship.

### Events

Use a state model such as draft, submitted, approved, published, cancelled, completed. Support capacity, waitlist promotion, registration cancellation, reminders, organizer roles and attendee visibility. QR check-in must use short-lived, signed, event-specific tokens validated by a server. A client-generated code or a checked-in UI state is not proof of attendance.

### Messages and dating

All messages may share an encrypted or access-controlled transport layer, but each conversation must have a distinct context: social, professional or dating. Participants alone can read a conversation. Dating data and conversations are private to opted-in dating members. A dating conversation must not become professional because one participant changes a setting. Context transfer requires a request and affirmative consent from both participants, recorded in the audit trail.

### Opportunities and applications

Opportunity creators need role permissions. Applications must be private to the applicant and authorized opportunity administrators. A founder, investor, incubator or organization should only see applications relevant to opportunities they own or administer.

### Admin and moderation

Admin operations must require a server-side admin claim/assignment, be audited, and support reason codes. No user can approve their own role request. Organization admins may only administer their own organization. Content removal and report outcomes must be logged.

## API/service boundaries

Suggested service groups:

- `identity`: account lifecycle, profile, role applications and role assignment review.
- `organizations`: organization verification, memberships, invitations and team roles.
- `social`: posts, comments, reactions, polls, follows and public discovery.
- `network`: connection request lifecycle, warm introductions, vouches and block lists.
- `events`: event lifecycle, RSVP, capacity, waitlists, reminders, signed QR check-in and attendee visibility.
- `opportunities`: role-aware listings, application submission and private review.
- `messages`: participant-authorized delivery, inbox context, blocking/reporting and mutual context transfers.
- `matching`: separate professional and romantic preferences, interests and mutual matches.
- `moderation`: reports, review queues, decisions and audit events.
- `notifications`: user preferences, in-app notifications, push and email delivery.
- `ai-assistant`: only permission-filtered retrieval; never expose private member data to unauthorized users.

## Security acceptance tests

Before launch, automate at least these checks:

1. An enthusiast can follow a founder but cannot create a direct connection request or DM to that founder.
2. An enthusiast can comment on an eligible public post but cannot read private or role-gated posts.
3. A profile cannot grant itself a role by changing request payloads or local storage.
4. An organization admin cannot modify members, events or opportunities for another organization.
5. A conversation participant can read messages; a non-participant cannot.
6. A dating conversation is excluded from professional inbox and search results.
7. Disabling Dating hides the dating profile and prevents new dating discovery.
8. A context transfer cannot complete without both participant approvals.
9. Event registration does not expose attendance unless the member opts in.
10. Event check-in tokens cannot be replayed, forged or used for a different event.
11. Opportunity applications are visible only to the applicant and authorized opportunity owners/reviewers.
12. Admin approvals, report decisions and role revocations are recorded in an audit log.
13. Deactivated, blocked or suspended accounts cannot continue protected actions with an old client state.

## Suggested rollout

1. Create a dedicated TFN Main backend project and confirm the selected organization, region, billing and data residency.
2. Implement schema, authorization functions and row-level access policy.
3. Add authentication, profile onboarding and a server-side role application workflow.
4. Connect read-only discovery and profile surfaces first.
5. Add social, follow/connection and communities.
6. Add opportunities and events.
7. Add participant-safe messaging and separate matching contexts.
8. Add admin review tooling, audit events, alerts and moderation operations.
9. Run security acceptance tests and a limited private beta.
10. Add payments, analytics, AI and advanced ecosystem intelligence only after core trust boundaries are proven.
