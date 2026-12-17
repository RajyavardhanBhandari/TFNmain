# TFN Main Threat Model

Last reviewed: 2026-12-18

## Assets

- Credentials, session verifiers, email addresses and recovery tokens.
- Public and private profile attributes, organization affiliations and role approvals.
- Posts, comments, connections, blocked-user lists and direct messages.
- Dating preferences, dating interests, and dating-context messages.
- Event registrations, attendee visibility and QR check-in records.
- Opportunity applications and uploaded documents (uploads are not enabled yet).
- Audit records, admin actions, database backups and service credentials.

## Trust boundaries

1. Browser to reverse proxy.
2. Reverse proxy to Node API.
3. Node API to PostgreSQL.
4. Node API to email delivery provider.
5. Organization administrator to organization-scoped records.
6. Platform moderator / super-admin to privileged operations.
7. Professional mode to dating mode.

## Principal threats and controls

| Threat | Required controls |
|---|---|
| Account takeover | Argon2id password hashing, verification, reset token hashing, session rotation, rate limits, secure cookies, MFA before high-risk launch |
| Session theft / fixation | Opaque random server-side sessions, hashed verifier storage, HttpOnly + Secure + SameSite cookie, expiry and revocation |
| CSRF | Strict SameSite cookie, exact Origin check for unsafe browser requests, no wildcard credentialed CORS |
| XSS | Contextual output escaping, no untrusted HTML, restrictive CSP, avoid unsafe DOM sinks |
| SQL injection | Parameterized SQL, bounded query values, least-privileged DB role |
| IDOR / tenant escape | Server-side ownership and membership checks for each resource; never trust a client-supplied role or org ID |
| Privilege escalation | Self-service role allowlist, pending role approval, default-deny middleware and immutable audit events |
| Dating data leakage | Separate mode-specific tables and conversation context; opt-in only; bilateral context transitions |
| Messaging abuse | Connection/permission checks, block enforcement, rate limits, reporting and moderation |
| Event stalking | Attendee visibility defaults, no automatic connections, consent-based check-in |
| Spam / scraping | Rate limits, pagination, query bounds, abuse reporting, monitoring and future bot controls |
| Supply-chain compromise | Exact direct dependency versions, Dependabot, npm audit, CodeQL, locked workflow permissions and reviewed updates |
| Secret leakage | Environment-only secrets, .gitignore, secret scanning, no sensitive log fields, rotation runbook |
| Data loss / ransomware | Encrypted backups, offsite retention, restore drills and least-privileged database access |

## Residual risks before public production

- MFA / passkeys and step-up authentication are not yet implemented.
- Email provider and account verification delivery must be configured and tested.
- A distributed rate-limit store is required before horizontal scaling.
- Malware scanning, safe file upload pipeline and document access controls are not implemented.
- Formal privacy retention, deletion and export workflows need product/legal review.
- Independent penetration test and security review are required.
- GitHub branch protection and secret-scanning settings must be enabled by a repository administrator; this integration could not verify or change them.

## Abuse cases that must be tested

- User A cannot read or mutate User B's private records by replacing UUIDs.
- An unapproved role request never grants role privileges.
- A member of Organization A cannot administer Organization B.
- A user blocked by another member cannot message, match, follow or connect around the block.
- Dating conversations cannot appear in professional lists or analytics.
- Event attendance is not visible when a member selected hidden visibility.
- Revoked sessions immediately fail on subsequent authenticated requests.
