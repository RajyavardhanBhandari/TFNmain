# TFN Main — role-aware startup ecosystem

TFN Main is the startup ecosystem platform with dedicated stakeholder workspaces. It is separate from TFN News & Insights and uses its own Supabase project.

## Product workspaces

- **Startup Enthusiast:** discovery, public conversations, communities and events.
- **Founder:** company workspace, fundraising discovery, hiring, collaboration and networking.
- **Investor / VC:** dealflow, founder discovery, portfolio and investor networking.
- **Incubator / Accelerator:** applications, portfolio companies, cohorts, programs and mentors.
- **E-Cell:** campus startup teams, competitions, events and industry partners.
- **Organization:** organization identity, members, jobs, events and partnerships.
- **Professional / Service Provider:** profile, services, enquiries, projects and opportunities.
- **TFN Admin:** approvals, organization verification, moderation and platform oversight.

## Current implementation state

The static front end and its preview interactions are implemented. A dedicated Supabase project has now been created in Mumbai and the initial backend schema has been applied.

**Connected now**
- Supabase project: `TFN Main` (`hqnamyyuidohqazaaord`), Mumbai region.
- 33 public relational tables and 9 role types.
- Row Level Security enabled on all 33 public tables.
- Passwordless email sign-in bootstrap and approved-role loading in the browser.
- Public publishable key only in `tfn-config.js`; no service-role/secret key is in the client.

**Still preview-only**
- Feeds, people search, connections UI, event listings/registration UI, communities, opportunities, inbox, Dating, media uploads, admin dashboards and analytics are not yet wired to live database APIs.
- There is no production website deployment yet.
- Supabase's default email sender only delivers to project-team addresses and is limited to 2 emails/hour. Configure custom SMTP (Resend's free tier is an option) before allowing public sign-ups.
- First TFN Admin must be bootstrapped using the documented secure SQL procedure before restricted-role approvals can be managed.

Do not use the application for real onboarding until the remaining APIs, authentication email delivery, RLS acceptance tests, moderation flows and deployment have been verified.

## Run locally

1. Clone this repository.
2. From the root, run `python3 -m http.server 4173`.
3. Open `http://localhost:4173`.

The GitHub Actions workflows run the UI and backend static checks on changes.

## Architecture and release guides

- [Deployment and free-tier architecture](DEPLOYMENT.md)
- [Backend schema and secure admin bootstrap](supabase/README.md)
- [Role experience matrix](docs/ROLE_EXPERIENCE_MATRIX.md)
- [Design system](docs/DESIGN_SYSTEM.md)
- [Backend implementation plan](docs/BACKEND_IMPLEMENTATION_PLAN.md)
- [Production readiness](docs/PRODUCTION_READINESS.md)

## Data boundary

Never connect TFN Main to the existing TFN News Supabase project. Do not move, read or write TFN News production data from this application.

The current browser key is a Supabase **publishable** key. It is expected to be visible in browser code; database access remains controlled by grants and RLS. Secret/service-role keys must remain server-side and must never be committed.
