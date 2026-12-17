# TFN Main — Role-aware ecosystem experience

TFN Main is a startup ecosystem platform, separate from TFN News & Insights.

## UI/UX product model

TFN uses a **shared platform with role-specific workspaces**. Each stakeholder gets dedicated navigation, dashboards, work queues and tools while sharing common platform foundations such as identity, global search, notifications, messaging infrastructure, discoverable public content, events and communities. Access is permission-controlled and is not granted merely by switching the visible workspace.

### Stakeholder workspaces

- **Startup Enthusiast:** social discovery, following, public conversations, communities and events.
- **Founder:** company workspace, runway and founder tools, fundraising discovery, hiring, collaboration and networking.
- **Investor / VC:** dealflow, founder discovery, investment interests, portfolio and investor networking.
- **Incubator / Accelerator:** applications, portfolio companies, cohorts, programs, mentor network and events.
- **E-Cell:** campus startup teams, competitions, campus events, communities and industry partners.
- **Organization:** organization identity, people and members, jobs, events and partnerships.
- **Professional / Service Provider:** professional profile, services, enquiries, projects and opportunities.
- **TFN Admin:** role approvals, organization verification, moderation, platform oversight and analytics.

### Shared foundations

- One person identity with multiple roles and organization affiliations.
- Shared global search, notifications and message infrastructure.
- Events and communities surfaced according to role permissions.
- Role-aware visibility and separate dating, social and professional conversation contexts.
- Mobile navigation that preserves the active workspace and important common journeys.

## Run the UI preview

This is a static front-end preview with browser-local demo state.

1. Open `index.html` in a browser or serve this folder with any static server.
2. Use the workspace switcher in the left sidebar (desktop) or menu icon (mobile) to inspect each stakeholder experience.
3. Demo changes are saved only to the local browser.

## Scope and release status

The UI demonstrates the intended screen hierarchy, navigation, role-based dashboards, module surfaces and representative interactions. It does not provide production authentication, backend authorization, server-persisted records, live messaging, real matching, payment, email delivery, moderation operations, AI inference, QR validation or admin execution. Never use this preview for actual member onboarding.

The role switcher is for design preview. Production workspaces must only be provisioned after server-side approval and permission checks.
