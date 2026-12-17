# TFN Main — The Founder Nation

TFN Main is the startup ecosystem platform for founders, investors, startups, incubators, E-Cells, organizations and startup enthusiasts. It is a separate product from TFN News & Insights.

## Run locally

No build step or package installation is required.

1. Open `index.html` in a browser, or run a local static server from this folder.
2. The prototype stores demo interactions in browser `localStorage`.
3. Use the left navigation (desktop) or bottom navigation (mobile) to explore modules.

## Included web experience

- TFN Connect
- TFN Match with separate Professional and Dating modes
- TFN Social feed, post composer, appreciation, save and comment UI
- Profiles & Identity
- Launchpad / Products
- Communities
- Events
- Opportunities
- Messages with Primary / General / Requests inbox structure
- Discover
- Live
- Ask TFN
- Responsive desktop, tablet and mobile layouts

## Important implementation status

This repository currently contains a **front-end interactive prototype**. The demo has seeded sample data and local browser state. It is not yet connected to production authentication, a backend database, real-time messaging, payment or email services, AI inference, push notifications, QR check-in, or TFN moderation workflows. Do not treat demo actions as actual member actions.

## Production architecture to implement next

- Shared identity and authentication service; one account can hold multiple roles and organization affiliations.
- Role / organization verification, invitation and approval workflows, policy-based permissions and audit logs.
- API-backed profiles, posts, reactions, comments, follows, connection requests and blocks.
- Professional and dating modes with separated discovery, privacy settings and chat context.
- Events lifecycle: host permissions, registration, capacity, waitlists, cancellations, reminders, QR check-in and attendee visibility controls.
- Messaging: real-time delivery, inbox folders, requests, reports, blocks and explicit context transitions.
- Admin review queue, moderation, verification, reporting and appeals.
- Search, recommendations, notifications, analytics, security, accessibility and automated tests.

## Product guardrails

- Startup enthusiasts can join openly and interact with public content; direct messaging to restricted-role accounts is permission-controlled.
- Founder, investor, incubator, E-Cell and organization roles require the configured invitation / application / approval process.
- A user may hold multiple roles, but access is permission-checked per role and organization.
- Event co-attendance never silently creates a connection. Attendee visibility and networking actions are opt-in.
- Dating and professional discovery / conversations remain separate unless both participants explicitly choose a context transition.
