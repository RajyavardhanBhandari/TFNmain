# TFN Main — Role-aware ecosystem experience

TFN Main is the startup ecosystem platform. It is a separate product from TFN News & Insights.

## Product model

TFN is one shared ecosystem with dedicated stakeholder workspaces. Every role gets its own navigation, dashboard priorities, tasks and tools. Shared platform foundations include identity, global search, notifications, common messaging infrastructure, public discovery, events and communities.

### Stakeholder workspaces

- **Startup Enthusiast:** social discovery, following, public conversations, communities and events.
- **Founder:** company workspace, founder toolkit, fundraising discovery, hiring, collaboration and networking.
- **Investor / VC:** dealflow, founder discovery, investment interests, portfolio and investor networking.
- **Incubator / Accelerator:** applications, portfolio companies, cohorts, programs, mentor network and events.
- **E-Cell:** campus startup teams, competitions, campus events, communities and industry partners.
- **Organization:** organization identity, people and members, jobs, events and partnerships.
- **Professional / Service Provider:** professional profile, services, enquiries, projects and opportunities.
- **TFN Admin:** role approvals, organization verification, moderation, platform oversight and analytics.

## Run the frontend preview

The current repository is a static front-end preview with browser-local demo state.

1. Clone the repository and check out the feature branch.
2. From the repository root, run `python3 -m http.server 4173`.
3. Open `http://localhost:4173`.
4. Use the workspace switcher to inspect each stakeholder experience. Sample actions save to the current browser's local storage.

The preview includes role-specific dashboards, Social, Discover, Connect, Match, Launchpad, Communities, Events, Opportunities, Messages, Founder Toolkit, Profiles & Identity, Live, Ask TFN, Settings and a TFN Learning launch placeholder. Demo-only actions include profile follows, public comments, connection requests where permitted, RSVPs, custom event/opportunity/community/Launchpad drafts, role requests, application interest, conversation blocking/reporting and local moderation review.

## Quality checks

Run:

```sh
node --check app.js
node scripts/ui-check.mjs
```

The GitHub Actions workflow runs these checks on pushes and pull requests.

## Important release boundary

This is **not a production social network yet**. All preview data is stored in one browser and is not shared between users. The repository does not currently contain a connected TFN Main authentication or database environment.

The preview does not provide production authentication, server-side role authorization, database persistence, live messaging, real matching, payments, email delivery, working QR validation, push notifications, media storage, AI inference or real admin execution. Do not use it for real member onboarding or sensitive information.

The role switcher is for design review only. Production workspaces must be provisioned only after server-side role and organization approval. See:
- [Role experience matrix](docs/ROLE_EXPERIENCE_MATRIX.md)
- [Design system](docs/DESIGN_SYSTEM.md)
- [Backend implementation plan](docs/BACKEND_IMPLEMENTATION_PLAN.md)
- [Production readiness](docs/PRODUCTION_READINESS.md)

## Backend foundation branch

The branch `feat/tfn-main-backend-foundation` adds a separate TFN Main backend foundation:

- A relational model for identity, approved roles, organizations, follows/connections, social posts, communities, events, opportunities, messages, Dating, notifications, reports and media.
- Row-level security declarations and scoped policies on every public table.
- Server-checked RPCs for role review, connection acceptance, event registration, conversation creation, Dating interest and mutually approved conversation-context transfer.
- Passwordless email sign-in and authenticated profile/approved-role loading in the browser.
- A blank, safe `tfn-config.js` that accepts only a Supabase URL and publishable key.
- A second CI workflow for schema-boundary and JavaScript checks.

**This remains a backend foundation, not a live deployment.** The SQL is not applied, no TFN Main Supabase project is connected, and content modules still use local preview data. Review [the backend setup notes](supabase/README.md) before creating a dedicated project and migration. Never connect the TFN News project.
