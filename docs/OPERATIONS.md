# Operations and Deployment Runbook

## Environments

Maintain separate development, staging and production environments. Each environment must have its own database, email provider credentials, cookie scope, and secrets. Do not copy production user data into development.

## Required production configuration

- Node.js 26 Active LTS or a newer supported LTS line.
- PostgreSQL with TLS in transit, encrypted storage, automated backups and restricted network access.
- DATABASE_URL for a dedicated runtime database role with only required DML privileges.
- SESSION_PEPPER with at least 32 random bytes, managed by a secret manager.
- APP_ORIGINS containing exact HTTPS origins, no wildcard.
- EMAIL_PROVIDER_URL, EMAIL_PROVIDER_TOKEN and EMAIL_FROM.
- TLS at the ingress and HSTS at the public edge.
- A shared rate-limit store for multi-instance deployments.
- Centralized structured logs, alerting, uptime monitoring and error tracking with PII redaction.

## First local setup

1. Copy .env.example to .env and replace all placeholder values.
2. Start PostgreSQL using docker compose or a managed database.
3. Create the database and runtime role. Do not use a database superuser for the app.
4. Install dependencies with npm install.
5. Run npm run db:migrate.
6. Configure the email delivery adapter before testing verification or account recovery.
7. Start with npm run dev.
8. Open http://localhost:3000 and check /api/v1/health/live and /api/v1/health/ready.

## One-time administrator bootstrap

Set BOOTSTRAP_ADMIN_EMAIL and BOOTSTRAP_ADMIN_PASSWORD in a secure operator environment, then run npm run admin:bootstrap once. Remove both values immediately afterwards. The command refuses to overwrite an existing super-admin. Do not create an admin through public registration.

## Deployment sequence

1. Build the container in CI and scan dependencies.
2. Back up the production database and verify backup success.
3. Apply backward-compatible migrations using the migration job.
4. Deploy the immutable container image by digest.
5. Verify liveness, readiness, authentication, registration email delivery, session revocation, and key API routes.
6. Monitor error rate, latency, database pool saturation, auth failures and moderation reports.
7. Keep the previous image digest available for rollback.

## Backup and restore

- Enable managed PostgreSQL point-in-time recovery and encrypted daily backups.
- Restrict backup read access to designated operators.
- Set and document RPO/RTO before launch.
- Run restore drills at least quarterly and after major database changes.
- Verify restored row counts and application-level checks before routing traffic.
- Never restore production backups into an untrusted environment.

## Incident response

1. Triage scope and severity; preserve relevant logs.
2. Revoke compromised sessions and rotate affected credentials.
3. Disable affected routes or integrations using a documented feature flag / service control.
4. Contain the incident and assess access to personal, dating, organization and event data.
5. Restore from a known-good deployment or backup only after integrity checks.
6. Notify affected parties and authorities where required by applicable law.
7. Document root cause, corrective actions and a post-incident review.

## Rollback

Application rollback must use the last known-good container digest. Database migrations should be additive and backward-compatible; destructive schema changes require a separate reviewed migration and a tested restore plan. Do not automatically reverse a migration that may have discarded user data.
