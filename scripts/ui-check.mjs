import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";

const [html, css, js, readme] = await Promise.all([
  readFile(new URL("../index.html", import.meta.url), "utf8"),
  readFile(new URL("../styles.css", import.meta.url), "utf8"),
  readFile(new URL("../app.js", import.meta.url), "utf8"),
  readFile(new URL("../README.md", import.meta.url), "utf8")
]);

assert.match(html, /id="app"/, "index.html must include the app mount point");
assert.match(html, /\.\/styles\.css/, "index.html must load styles.css");
assert.match(html, /\.\/app\.js/, "index.html must load app.js");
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

assert.match(js, /Separate contexts\. Mutual consent\./);
assert.match(js, /Attendance is yours to control\./);
assert.match(readme, /role-specific workspaces/i);

console.log("TFN Main UI integrity checks passed.");
