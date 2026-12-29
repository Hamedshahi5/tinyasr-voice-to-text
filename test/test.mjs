// Local route test for the worker (mocked Cache API).
import assert from "node:assert";

globalThis.caches = {
  default: {
    async match() { return undefined; },
    async put() {},
  },
};

const worker = (await import("../dist/worker.js")).default;
const ctx = { waitUntil() {} };
const env = {};
const req = (path, init) => worker.fetch(new Request("https://example.test" + path, init), env, ctx);

// Hub
let r = await req("/");
assert.equal(r.status, 200);
let body = await r.text();
assert.ok(body.includes("ابزارهای حامد") && body.includes('href="voice/"') && !body.includes('subtitle'), "hub links");
assert.ok(body.includes("حامد بلوچ"), "hub signature");
// v4 multilingual hub: selector, shared key, ?ui=, key parity, syntax
assert.ok(body.includes('id="ui-lang"') && body.includes('"tinyasr-ui-lang"') && body.includes('.get("ui")'), "hub ui lang");
assert.ok(["fa","en","ar","tr","ru"].every(l => body.includes(`<option value="${l}">`)), "hub ui options");
const hubStrings = Function("return " + body.match(/const HUB_STRINGS = (\{[\s\S]*?\n\});/)[1])();
const hubBase = Object.keys(hubStrings.fa).sort();
assert.ok(["fa","en","ar","tr","ru"].every(l =>
  JSON.stringify(Object.keys(hubStrings[l]).sort()) === JSON.stringify(hubBase)
  && Object.values(hubStrings[l]).every(v => typeof v === "string" && v.length > 0)), "hub strings parity");
new Function([...body.matchAll(/<script>([\s\S]*?)<\/script>/g)].at(-1)[1]);

// Redirects to trailing-slash paths (relative assets depend on them)
r = await req("/voice");
assert.equal(r.status, 308);
assert.ok(r.headers.get("location").endsWith("/voice/"));
r = await req("/subtitle");
assert.equal(r.status, 404);
r = await req("/subtitle/");
assert.equal(r.status, 404);

// Voice page + isolation headers + back link
r = await req("/voice/");
assert.equal(r.status, 200);
assert.equal(r.headers.get("cross-origin-opener-policy"), "same-origin");
assert.equal(r.headers.get("cross-origin-embedder-policy"), "credentialless");
body = await r.text();
assert.ok(body.includes("TinyASR"), "voice page");
assert.ok(body.includes('href="../"'), "voice back link");
assert.ok(body.includes('pack:"fa"') && body.includes('pack:"en-fa"') && body.includes('id="lang"'), "voice languages");
assert.ok(body.includes('id="dl-vtt"') && body.includes('id="history-search"') && body.includes('id="pause"'), "voice v3 controls");
assert.ok(body.includes('id="ui-lang"') && body.includes('"tinyasr-ui-lang"') && body.includes('.get("ui")')
  && body.includes("Intl.DisplayNames") && body.includes('id="hub-back"'), "voice v5 ui lang + back link");
const voiceStrings = Function("return " + body.match(/const UI_STRINGS = (\{[\s\S]*?\n\});/)[1])();
const voiceBase = Object.keys(voiceStrings.fa).sort();
assert.ok(["fa","en","ar","tr","ru"].every(l =>
  JSON.stringify(Object.keys(voiceStrings[l]).sort()) === JSON.stringify(voiceBase)
  && Object.values(voiceStrings[l]).every(v => typeof v === "string" && v.length > 0)), "voice strings parity");
new Function([...body.matchAll(/<script>([\s\S]*?)<\/script>/g)].at(-1)[1]);
assert.equal([...body.matchAll(/\b(fa|en|ar|tr|az|ur|ku|ru|uk|es|it|pt|fr|de|hi|id|ms|uz|tg|tk|zh|ja|ko):\{label/g)].length, 23, "23 speech languages");
assert.ok(!body.includes('/subtitle/'), "no subtitle translator");
assert.ok(body.includes('class="quicknav"') && ["nav-convert","nav-text","nav-history","nav-settings","model-group","edit-group","export-group"].every(id => body.includes(`id="${id}"`)), "categorized voice UI");

// Voice PWA pieces under /voice/
r = await req("/voice/manifest.webmanifest");
assert.equal(r.status, 200);
const manifest = await r.json();
assert.equal(manifest.start_url, ".");
assert.equal(manifest.scope, ".");
r = await req("/voice/sw.js");
assert.equal(r.status, 200);
body = await r.text();
assert.ok(body.includes("/voice/assets/") && body.includes("/voice/models/") && body.includes("hamed-tools-voice-v5"), "sw scoped paths + v5 cache");
assert.equal(r.headers.get("service-worker-allowed"), "/voice/");
r = await req("/voice/icon.svg");
assert.equal(r.status, 200);
r = await req("/voice/health");
const voiceHealth = await r.json();
assert.equal(voiceHealth.app, "tinyasr-fa");
assert.equal(voiceHealth.version, 5);
assert.deepEqual(voiceHealth.uiLanguages, ["fa","en","ar","tr","ru"]);
assert.ok(voiceHealth.models.includes("en-fa"));

// Health + 404 + method guard
r = await req("/health");
const health = await r.json();
assert.equal(health.app, "hamed-tools-fa");
assert.equal(health.version, 5);
assert.deepEqual(health.uiLanguages, ["fa","en","ar","tr","ru"]);
assert.deepEqual(health.tools, { voice: "/voice/" });
r = await req("/nope");
assert.equal(r.status, 404);
r = await req("/", { method: "POST" });
assert.equal(r.status, 405);

// Removed subtitle API
r = await req("/subtitle/api/translate", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ lines: ["Hello"] }) });
assert.equal(r.status, 405);

console.log("all worker route tests passed");
