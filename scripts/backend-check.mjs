import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";

const schema = await readFile(new URL("../supabase/schema.sql", import.meta.url), "utf8");
const backend = await readFile(new URL("../backend.js", import.meta.url), "utf8");
const config = await readFile(new URL("../tfn-config.js", import.meta.url), "utf8");

const tables = [...schema.matchAll(/create table public\.([a-z_]+)/g)].map((match) => match[1]);
assert.ok(tables.length >= 30, "Expected core platform tables; found " + tables.length);
for (const table of tables) {
  const rls = new RegExp("alter table public\\." + table + " enable row level security", "i");
  assert.match(schema, rls, "RLS missing: " + table);
}
assert.match(schema, /private\.handle_new_auth_user/);
assert.match(schema, /private\.review_role_application/);
assert.match(schema, /private\.is_restricted_user/);
assert.match(schema, /private\.is_conversation_participant/);
assert.match(schema, /private\.respond_context_transfer/);
assert.match(schema, /private\.express_dating_interest/);
assert.match(backend, /signInWithOtp/);
assert.match(backend, /getAllowedRoles/);
assert.match(backend, /SIGNED OUT · CONTENT PREVIEW/);
assert.ok(!/service[_-]?role|secret[_-]?key/i.test(config), "Browser config must not contain privileged key names");
assert.match(config, /supabasePublishableKey/);
console.log("TFN Main backend checks passed: " + tables.length + " tables with RLS declarations, account bootstrap, auth and role boundaries.");
