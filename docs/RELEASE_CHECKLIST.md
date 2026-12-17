# Production Release Checklist

A release is blocked until all mandatory items are evidenced.

## Code and review
- [ ] Pull request reviewed by a second engineer for security-sensitive changes.
- [ ] CI syntax, tests, dependency audit, CodeQL and container build pass.
- [ ] No secrets, test accounts or real user data in the diff.
- [ ] Dependency lockfile is generated and committed from a trusted environment.
- [ ] Database migration reviewed, tested on staging and rollback impact documented.

## Identity and authorization
- [ ] Email verification and password recovery delivery tested end-to-end.
- [ ] MFA / passkeys and step-up auth decision recorded for admin accounts.
- [ ] Role and organization matrix tested with positive and negative cases.
- [ ] IDOR, cross-tenant access and revoked-session tests pass.
- [ ] Account suspension, deletion, export and recovery flows tested.

## Privacy and abuse
- [ ] Dating mode is opt-in and fully separated from professional mode.
- [ ] Dating-to-professional transitions require mutual consent.
- [ ] Event attendee visibility defaults and check-in consent tested.
- [ ] Block, report, mute and moderation workflows available.
- [ ] Retention schedules, privacy notice, terms and consent records approved.

## Operations
- [ ] HTTPS, HSTS, DNS, certificates and trusted proxy configuration verified.
- [ ] Production secrets stored in a secret manager and rotation documented.
- [ ] Database network isolation, least-privileged role and encrypted backups verified.
- [ ] Restore drill completed; RPO/RTO agreed.
- [ ] Central logs and alerts redact credentials and sensitive message contents.
- [ ] Shared rate-limit store and bot/abuse monitoring configured.
- [ ] Load, accessibility and cross-browser testing completed.
- [ ] Independent penetration test and critical findings remediation completed.

## Sign-off
- Product owner: __________________ Date: __________
- Engineering owner: ______________ Date: __________
- Security reviewer: ______________ Date: __________
- Operations owner: _______________ Date: __________
