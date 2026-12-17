# TFN Main Architecture

## Product boundary

TFN Main is the role-aware startup ecosystem platform. TFN News & Insights remains a separate product and is not hosted or coupled by this application.

## Runtime topology

- Browser client: responsive web interface.
- Node.js API: same-origin JSON API under /api/v1.
- PostgreSQL: system of record.
- Email provider: verification and account-recovery delivery adapter.
- Reverse proxy / platform ingress: TLS termination, request-size limits, trusted proxy boundary, and deployment health routing.

The API is the authorization boundary. Client-side state and hidden controls are never trusted for access decisions.

## Identity and roles

An account has one stable user identity and may hold multiple approved role assignments and organization memberships. Startup Enthusiast is the only open self-service role. Founder, Investor, Incubator, E-Cell, Organization Admin, Moderator and Super Admin roles are requested, invited or provisioned through controlled workflows and approved server-side.

A role never grants access to another organization by itself. Organization membership and organization-scoped permissions are evaluated independently.

## Twelve product modules

1. Connect: explicit connection requests and accepted relationships.
2. Match: separate professional and dating modes, opt-in profile visibility and mode-specific interests.
3. Social: public / connections / private content and moderated interactions.
4. Profiles & Identity: one person identity with role affiliations.
5. Launchpad: startups and product listings.
6. Communities: membership and moderation.
7. Events: registration, capacity, waitlists, cancellations, check-in, and user-controlled attendee visibility.
8. Opportunities: jobs, funding, programs, collaborations and applications.
9. Messages: participant-scoped conversations with professional or dating context.
10. Discover: searchable public records only; private data is never searchable.
11. Live: event-backed broadcasts and scheduled sessions.
12. Ask: AI assistant only after a provider, data access policy, retention controls and safety evaluation are configured.

## Relationship and privacy invariants

- Event co-attendance does not create a follow, connection, match or conversation.
- QR networking requires an explicit scan plus consent from the people involved.
- Dating discovery, preferences, interests and messages remain isolated from professional mode.
- A dating conversation cannot be converted to a professional conversation unilaterally. Both participants must approve a context-transition request.
- Blocking and reporting take precedence over connection, matching, and messaging.
- A startup enthusiast cannot initiate a direct message to a restricted-role account unless the platform's future approved messaging-request workflow explicitly permits it.
- Every privileged action is checked server-side and written to an audit trail.

## Data ownership

Users own their personal profile and personal content. Organization data is controlled by the organization's authorized administrators. Super-admin access is exceptional, audited and limited to platform operations. User deletion, legal holds, retention, export and data-subject request workflows must be specified before public launch.
