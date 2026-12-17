# Contributing

## Engineering workflow

1. Create a focused branch from an up-to-date main branch.
2. Keep pull requests narrowly scoped and use conventional commit messages.
3. Add or update automated tests for each behavior change.
4. Run \`npm run check\`, \`npm test\`, and \`npm audit --audit-level=high\` before opening a pull request.
5. Request review for authentication, authorization, schema, infrastructure, and sensitive-data changes.
6. Never merge a security-sensitive change without passing CI and reviewing the diff.

## Commit convention

- \`feat:\` user-facing capability
- \`fix:\` bug or security correction
- \`test:\` automated test
- \`docs:\` documentation
- \`chore:\` tooling and maintenance
- \`refactor:\` behavior-preserving restructuring

## Security rules

- Never commit secrets, credentials, real user data, or production exports.
- Validate all untrusted input at the API boundary.
- Use parameterized SQL only.
- Enforce authorization on every protected server request; hiding a UI element is not authorization.
- Prefer deny-by-default permission checks.
- Avoid logging credentials, cookies, message bodies, dating preferences, and other sensitive data.
- Add a migration for every schema change and document rollback considerations.
- Do not use localStorage or sessionStorage for authentication tokens.
