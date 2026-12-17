# TFN Main — Role Experience Matrix

## Product principle

TFN Main is a shared startup ecosystem with distinct stakeholder workspaces. It must not render one generic dashboard and merely change a role badge. Each approved role receives its own information architecture, dashboard priorities, task flows, terminology and organization-level capabilities.

A single person may hold multiple approved roles and organization affiliations. Switching workspaces changes the active context; it does not create a new person identity or grant privileges on its own.

## Stakeholders and primary jobs

| Stakeholder | Primary job in TFN | Dedicated workspace surfaces |
|---|---|---|
| Startup Enthusiast | Explore and participate in the ecosystem | Home feed, Discover, Social, Communities, Events, inbox |
| Founder | Build a company and access the startup ecosystem | Founder overview, Startup profile, Connect, Match, Launchpad, Opportunities, Founder Toolkit, Communities, Events, Messages |
| Investor / VC | Discover founders and manage investment relationships | Investor overview, Dealflow, Founder discovery, Portfolio, Connect, Open calls, Events, market conversations, Messages |
| Incubator / Accelerator | Source, assess and support startups | Program overview, Applications, Startup portfolio, Programs & cohorts, Mentor network, Events, Communities, Opportunities |
| E-Cell | Run a campus entrepreneurship ecosystem | Campus overview, Startup teams, Challenges, Campus events, Campus community, Opportunities, Industry partners |
| Organization | Manage institutional presence and people | Organization overview, Organization profile, People & members, Jobs & opportunities, Events, Partnerships, Communities |
| Professional / Service Provider | Make expertise discoverable and win work | Professional overview, Professional profile, Services, Enquiries & leads, Discover, Jobs & projects, Events |
| TFN Admin / Moderator | Operate and protect the platform | Admin overview, Role approvals, Moderation queue, Members, Organizations, Events oversight, Platform analytics, Settings |

## Shared platform foundations

- One person identity and account lifecycle.
- Approved multi-role assignments and organization affiliations.
- Common global search, notifications, account settings and accessibility patterns.
- Shared message infrastructure with explicit context boundaries.
- Common Events and Communities capabilities, displayed and permissioned by role.
- Public ecosystem discovery, with private attributes excluded from search and recommendations.
- Consistent help, reporting, blocking, safety and privacy controls.

## Shared capability, differentiated workflow

A capability may appear in multiple workspaces but must adapt its actions and defaults:

- **Events:** enthusiasts discover and RSVP; founders network; E-Cells and incubators host; organizations manage registrants; TFN Admin oversees safety and compliance.
- **Opportunities:** founders publish hiring/collaboration needs; investors publish funding calls; incubators publish programs; professionals discover and respond; TFN Admin moderates.
- **Profiles:** people manage personal identity; founders attach startup affiliations; organizations manage institutional identity; TFN Admin verifies claims.
- **Messages:** all roles share conversation infrastructure, but access depends on permissions, relationship state and context.
- **Discover:** content and people shown depend on role, profile visibility, block lists and approved memberships.

## Access and trust boundaries

- Startup Enthusiast is the open self-service signup role.
- Founder, Investor / VC, Incubator, E-Cell, Organization and other privileged role assignments require invitation or application plus TFN review according to role policy.
- E-Cell accounts require an institutional affiliation check, such as an approved university email and relevant sponsor/authorization evidence.
- Organization membership is distinct from a personal role. Organization admins may administer only their own organization.
- The client-side workspace switcher is a UI preview only. Production role authorization must be enforced server-side.
- No person may self-approve a privileged role or organization verification.
- Admin and moderation actions must be authorized, logged and auditable.

## Dating and professional Match

- Dating is an opt-in romantic experience, not a synonym for co-founder matching.
- Professional Match supports founder, co-founder, collaborator, hiring and mentorship intentions.
- Dating discovery, preferences and conversations are private to Dating mode.
- Dating and professional conversations can use common message infrastructure only if context is explicit and isolation is enforced.
- A conversation cannot be switched from Dating to Professional by one participant alone; require mutual consent and preserve an audit event.
- A mutual dating match does not automatically become a professional connection.

## Event networking and attendance privacy

- QR scan flows require explicit user-initiated actions and clear consent.
- Co-attendance is not a relationship and must never automatically create a follow, connection, match or chat.
- Attendee lists and post-event discovery respect each member's visibility preference.
- Hosts receive only the information required to operate their event.

## UI coverage included in the current frontend preview

- Role-specific side navigation and role-specific home dashboards.
- Shared global search, notification entry point, profile access and workspace switcher.
- Social feed, Discover, Connect, Match, Launchpad, Communities, Events, Opportunities, Messages, Founder Toolkit, Profiles & Identity, Live, Ask TFN, TFN Learning placeholder, Settings and representative role-only surfaces.
- Desktop/tablet/mobile responsive layout with mobile bottom navigation.
- Sample records and local interactions only; no production member data or connected backend.

## Unfinished production work

The preview does not implement account authentication, server-side permission enforcement, real application/approval flows, persistent APIs, real-time messages, real matchmaking, QR check-in validation, admin moderation execution, analytics ingestion, notifications delivery or AI inference. Those require backend implementation and security testing.
