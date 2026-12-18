import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";

const schema = await readFile(new URL("../supabase/schema.sql", import.meta.url), "utf8");
const backend = await readFile(new URL("../backend.js", import.meta.url), "utf8");
const config = await readFile(new URL("../tfn-config.js", import.meta.url), "utf8");
const html = await readFile(new URL("../index.html", import.meta.url), "utf8");

const tables = [...new Set([...schema.matchAll(/create table (?:if not exists )?public\.([a-z_]+)/gi)].map((match) => match[1]))];
assert.ok(tables.length >= 30, "Expected core platform tables; found " + tables.length);
for (const table of tables) {
  const rls = new RegExp("alter table public\\." + table + " enable row level security", "i");
  assert.match(schema, rls, "RLS missing: " + table);
}
assert.equal((schema.match(/\$\$/g) || []).length % 2, 0, "SQL dollar-quote delimiters must be balanced");
assert.match(schema, /private\.handle_new_auth_user/);
assert.match(schema, /private\.review_role_application/);
assert.match(schema, /private\.is_restricted_user/);
assert.match(schema, /private\.is_conversation_participant/);
assert.match(schema, /private\.respond_context_transfer/);
assert.match(schema, /private\.express_dating_interest/);
assert.match(schema, /private\.validate_e_cell_role_application/);
assert.match(schema, /startup_listings_status_audit|startup_listing_status_audit/);
assert.match(schema, /notification_preferences/);
assert.match(schema, /startup_listings_update/);

assert.match(schema, /public\.review_report/);
assert.match(schema, /private\.notify_new_message/);
assert.match(schema, /private\.notification_preference_enabled/);
assert.match(schema, /event_registration_notifications/);
assert.match(schema, /event_waitlist_notifications/);
assert.match(schema, /opportunity_application_notifications/);
assert.match(schema, /community_membership_notifications/);
assert.match(backend, /saveDatingProfile/);
assert.match(backend, /expressDatingInterest/);
assert.match(backend, /markAllNotificationsRead/);
assert.match(backend, /saveNotificationPreferences/);
assert.match(backend, /createReport/);
assert.match(backend, /createStartupListing/);
assert.match(backend, /reviewStartupListing/);
assert.match(schema, /role_applications_validate_e_cell/);
assert.match(backend, /reviewRoleApplication/);
assert.match(schema, /organizations_add_creator_owner/);
assert.match(schema, /organization_memberships_invite/);
assert.match(schema, /Only TFN administrators may change review status/);
assert.match(schema, /verification_evidence\) on public\.organizations to authenticated/);
assert.ok(!/grant execute on all functions in schema private/i.test(schema), "Private trigger functions must not be granted wholesale");
assert.ok(!/grant execute on function private\.has_role_for/i.test(schema), "Do not expose arbitrary role lookup");
assert.match(backend, /signInWithOtp/);
assert.match(backend, /getAllowedRoles/);
assert.match(backend, /SIGNED OUT · PREVIEW/);
assert.match(backend, /rpc\("discoverable_profiles"\)/);
assert.match(backend, /cancel_event_registration/);
assert.match(backend, /createConnectionRequest/);
assert.match(backend, /applyOpportunity/);
assert.match(backend, /event\.target===dismiss/);
assert.match(config, /supabasePublishableKey/);
const configCode = config.replace(/\/\/.*$/gm, "");
assert.ok(!/service[_-]?role|secret[_-]?key/i.test(configCode), "Browser config must not contain privileged key names");
assert.match(html, /supabase-js@2\.120\.1/);
assert.match(html, /backend\.js/);
assert.match(backend, /shouldCreateUser:true/);

console.log("TFN Main backend checks passed: " + tables.length + " RLS-protected tables, auth bootstrap, workspace permission boundary and SQL security checks.");
