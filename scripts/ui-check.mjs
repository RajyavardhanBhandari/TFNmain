import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
import vm from "node:vm";

const [html, css, js, readme, roleMatrix, backendPlan] = await Promise.all([
  readFile(new URL("../index.html", import.meta.url), "utf8"),
  readFile(new URL("../styles.css", import.meta.url), "utf8"),
  readFile(new URL("../app.js", import.meta.url), "utf8"),
  readFile(new URL("../README.md", import.meta.url), "utf8"),
  readFile(new URL("../docs/ROLE_EXPERIENCE_MATRIX.md", import.meta.url), "utf8"),
  readFile(new URL("../docs/BACKEND_IMPLEMENTATION_PLAN.md", import.meta.url), "utf8")
]);

assert.match(html, /id="app"/, "index.html must include the app mount point");
assert.match(html, /\.\/styles\.css/, "index.html must load styles.css");
assert.match(html, /\.\/app\.js/, "index.html must load app.js");
assert.match(html, /tfn-favicon\.svg/, "index.html must load the TFN favicon");
assert.match(html, /Skip to main content/, "index.html must include a skip link");
assert.equal((css.match(/{/g) || []).length, (css.match(/}/g) || []).length, "CSS braces must balance");

const roleLabels = [
  "Startup Enthusiast", "Founder", "Investor / VC", "Incubator",
  "E-Cell", "Organization", "Professional / Service Provider", "TFN Admin"
];
for (const label of roleLabels) assert.ok(js.includes(label), `Missing role workspace: ${label}`);

const surfaces = [
  "renderHome", "renderSocial", "renderDiscover", "renderConnect",
  "renderMatch", "renderLaunchpad", "renderCommunities", "renderEvents",
  "renderOpportunities", "renderMessages", "renderTools", "renderProfile",
  "renderStartup", "renderLive", "renderAsk", "renderLearning", "renderSettings"
];
for (const surface of surfaces) assert.ok(js.includes(`function ${surface}`), `Missing UI surface: ${surface}`);

for (const required of [
  "function mayConnectTo", "function mayMessagePerson", "function allEvents",
  "function renderApprovals", "function renderPersonCard", "function renderRight",
  'data-action="follow-person"', 'if(f.id==="apply-form")',
  'if(f.id==="event-form")', 'if(f.id==="role-request-form")'
]) assert.ok(js.includes(required), `Missing completed workflow: ${required}`);

assert.match(js, /Attendance is yours to control\./);
assert.match(js, /Separate contexts\. Mutual consent\./);
assert.match(js, /assets\/tfn-logo\.webp/, "Application must use the TFN master logo asset");
assert.match(js, /mayConnectTo\(person\)/, "Shared suggestions must respect role connection permissions");
assert.match(css, /--forest:#263a30/, "TFN brand forest token must be defined");
assert.match(js, /data-action="feed-tab"/, "Feed tabs must be interactive");
assert.match(js, /request pending/i, "Connection request state must be visible");
assert.match(js, /performLiveAction/, "Live interaction feedback must be centralized");
assert.match(js, /function openNotifications/, "Live notification panel must be present");
assert.match(js, /function renderModeration/, "Live admin moderation queue must be present");
assert.match(js, /review-startup-listing/, "Launchpad approval action must be present");
assert.match(js, /createStartupListing/, "Launchpad submissions must use the live API");
assert.match(js, /expressDatingInterest/, "Dating interest must use the mutual-interest RPC");
assert.match(js, /markAllNotificationsRead/, "Notification read state must be persisted");
assert.match(readme, /dedicated stakeholder workspaces|role-specific workspaces/i);
assert.match(roleMatrix, /Startup Enthusiast/i);
assert.match(backendPlan, /server-side/i);

const nodes = {};
const listeners = {};
const document = {
  title: "",
  addEventListener(type, fn) { (listeners[type] ||= []).push(fn); },
  querySelector(selector) {
    return nodes[selector] ||= { innerHTML: "", classList: { add(){}, remove(){}, toggle(){} } };
  },
  querySelectorAll() { return []; }
};
const localStorage = { getItem() { return null; }, setItem() {} };
const window = { scrollTo() {} };
const navigator = { clipboard: { writeText() { return Promise.resolve(); } } };
const location = { href: "https://tfn-preview.invalid/" };
const CSS = { escape(value) { return String(value); } };
const context = vm.createContext({ document, localStorage, window, navigator, location, CSS, console, structuredClone });
new vm.Script(js + `
globalThis.__tfnTest = {
  roles,
  state,
  setRole(role) { state.activeRole = role; },
  setView(next) { view = next; render(); },
  html() { return document.querySelector("#app").innerHTML; }
};
`).runInContext(context);

const app = context.__tfnTest;
for (const role of roleLabels) {
  app.setRole(role);
  app.setView("home");
  assert.ok(app.html().length > 10000, `Home view failed for ${role}`);
}
const views = [
  "social","discover","connect","match","launchpad","communities","events",
  "opportunities","messages","tools","profile","startup","live","ask",
  "learning","settings","approvals","moderation","dealflow","portfolio",
  "applications","programs","mentors","teams","competitions","partners",
  "organization","people","partnerships","services","leads","organizations","analytics"
];
app.setRole("Founder");
for (const view of views) {
  app.setView(view);
  const output = app.html();
  assert.ok(output.length > 100, `View did not render: ${view}`);
  assert.ok(!output.includes("undefined"), `Unexpected undefined output: ${view}`);
}
app.setRole("Startup Enthusiast");
app.setView("discover");
const enthusiastDiscover = app.html();
assert.ok(enthusiastDiscover.includes('data-action="follow-person" data-id="p1"'), "Enthusiast should be able to follow a restricted profile");
assert.ok(!enthusiastDiscover.includes('data-action="connect" data-id="p1"'), "Enthusiast must not see direct Connect for a restricted profile");
app.setView("home");
assert.ok(!app.html().includes('data-action="connect" data-id="p1"'), "Shared home suggestions must also hide Connect for restricted profiles");
app.setView("messages");
assert.ok(!app.html().includes("Ananya S."), "Dating inbox must stay hidden when Dating is disabled");
app.state.datingEnabled = true;
app.setView("messages");
assert.ok(app.html().includes("Ananya S."), "Opting in should reveal the Dating inbox context");

console.log("TFN Main UI checks passed: 8 roles, 33 views, brand assets, connection permissions and Dating inbox visibility.");
