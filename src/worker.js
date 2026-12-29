// TinyASR voice-to-text Worker (single-tool app; /voice/ kept for old links).
// Voice recognition runs on the visitor's device (TinyASR WebAssembly).
const VOICE_PAGE = __VOICE_JSON__;

const VOICE_MANIFEST = JSON.stringify({
  name: "ویس به متن TinyASR", short_name: "ویس به متن", lang: "fa", dir: "rtl",
  start_url: ".", scope: ".", display: "standalone", background_color: "#0b1220", theme_color: "#0b1220",
  icons: [{ src: "icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }], shortcuts: [{ name: "ضبط ویس فارسی", url: ".?lang=fa&ui=fa" }, { name: "Record English voice", url: ".?lang=en&ui=en" }],
});
const VOICE_ICON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="110" fill="#0b1220"/><rect x="216" y="70" width="80" height="190" rx="40" fill="#e8b64c"/><path d="M150 230a106 106 0 0 0 212 0" fill="none" stroke="#f3f6fc" stroke-width="34" stroke-linecap="round"/><path d="M256 336v76M190 442h132" stroke="#f3f6fc" stroke-width="34" stroke-linecap="round"/></svg>`;
const VOICE_SW = `
const CACHE = "hamed-tools-voice-v6";
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(["./", "manifest.webmanifest", "icon.svg"])).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/voice/assets/") || url.pathname.startsWith("/voice/models/")) {
    e.respondWith(caches.open(CACHE).then(async c => {
      const hit = await c.match(e.request);
      if (hit) return hit;
      const resp = await fetch(e.request);
      if (resp.ok) c.put(e.request, resp.clone());
      return resp;
    }));
    return;
  }
  if (e.request.mode === "navigate" && url.pathname.startsWith("/voice/")) {
    e.respondWith(fetch(e.request).then(resp => {
      const copy = resp.clone();
      caches.open(CACHE).then(c => c.put("./", copy));
      return resp;
    }).catch(() => caches.match("./")));
  }
});`;

const UPSTREAM = {
  "assets/tinyasr.wasm": "https://dkaraush.github.io/tinyasr/web/tinyasr.wasm",
  "assets/tinyasr-relaxed.wasm": "https://dkaraush.github.io/tinyasr/web/tinyasr-relaxed.wasm",
  "assets/tinyasr-mt.wasm": "https://dkaraush.github.io/tinyasr/web/tinyasr-mt.wasm",
  "assets/tinyasr-mt-relaxed.wasm": "https://dkaraush.github.io/tinyasr/web/tinyasr-mt-relaxed.wasm",
  "models/fa.tzf.gz": "https://huggingface.co/TelegramMessenger/TinyASR/resolve/main/models/fa.tzf.gz",
  "models/en-fa.tzf.gz": "https://huggingface.co/TelegramMessenger/TinyASR/resolve/main/models/en-fa.tzf.gz",
  "models/ar.tzf.gz": "https://huggingface.co/TelegramMessenger/TinyASR/resolve/main/models/ar.tzf.gz",
  "models/tr-az.tzf.gz": "https://huggingface.co/TelegramMessenger/TinyASR/resolve/main/models/tr-az.tzf.gz",
  "models/hi-mr-ur.tzf.gz": "https://huggingface.co/TelegramMessenger/TinyASR/resolve/main/models/hi-mr-ur.tzf.gz",
  "models/ku.tzf.gz": "https://huggingface.co/TelegramMessenger/TinyASR/resolve/main/models/ku.tzf.gz",
  "models/en-ru-uk.tzf.gz": "https://huggingface.co/TelegramMessenger/TinyASR/resolve/main/models/en-ru-uk.tzf.gz",
  "models/en-es-it-pt.tzf.gz": "https://huggingface.co/TelegramMessenger/TinyASR/resolve/main/models/en-es-it-pt.tzf.gz",
  "models/fr-de.tzf.gz": "https://huggingface.co/TelegramMessenger/TinyASR/resolve/main/models/fr-de.tzf.gz",
  "models/id-ms.tzf.gz": "https://huggingface.co/TelegramMessenger/TinyASR/resolve/main/models/id-ms.tzf.gz",
  "models/uz.tzf.gz": "https://huggingface.co/TelegramMessenger/TinyASR/resolve/main/models/uz.tzf.gz",
  "models/tg.tzf.gz": "https://huggingface.co/TelegramMessenger/TinyASR/resolve/main/models/tg.tzf.gz",
  "models/tk.tzf.gz": "https://huggingface.co/TelegramMessenger/TinyASR/resolve/main/models/tk.tzf.gz",
  "models/zh.tzf.gz": "https://huggingface.co/TelegramMessenger/TinyASR/resolve/main/models/zh.tzf.gz",
  "models/ja.tzf.gz": "https://huggingface.co/TelegramMessenger/TinyASR/resolve/main/models/ja.tzf.gz",
  "models/ko.tzf.gz": "https://huggingface.co/TelegramMessenger/TinyASR/resolve/main/models/ko.tzf.gz",
  "models/silero_vad.onnx.gz": "https://dkaraush.github.io/tinyasr/models/silero_vad.onnx.gz",
  "models/tinypar.tpar.gz": "https://dkaraush.github.io/tinyasr/models/tinypar.tpar.gz",
};

function baseHeaders(extra) {
  return Object.assign({
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
    "Permissions-Policy": "microphone=(self), camera=(), geolocation=()",
  }, extra || {});
}
function voiceHeaders(extra) {
  // Cross-origin isolation enables SharedArrayBuffer -> multi-threaded WASM.
  return baseHeaders(Object.assign({
    "Cross-Origin-Opener-Policy": "same-origin",
    "Cross-Origin-Embedder-Policy": "credentialless",
    "Cross-Origin-Resource-Policy": "same-origin",
  }, extra || {}));
}
function html(body, headers) {
  return new Response(body, { headers: Object.assign({
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": "no-cache",
  }, headers || {}) });
}
function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: baseHeaders({ "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }),
  });
}

async function asset(request, path, ctx) {
  const cache = caches.default;
  const cacheKey = new Request(new URL("/voice/" + path, request.url), { method: "GET" });
  const hit = await cache.match(cacheKey);
  if (hit) return hit;
  const upstream = await fetch(UPSTREAM[path], {
    headers: { "User-Agent": "hamed-tools (Cloudflare Worker asset proxy)" },
    cf: { cacheTtl: 86400, cacheEverything: true },
  });
  if (!upstream.ok || !upstream.body) {
    return new Response("asset unavailable: " + upstream.status, {
      status: 502, headers: voiceHeaders({ "Content-Type": "text/plain; charset=utf-8" }),
    });
  }
  const outHeaders = voiceHeaders({
    "Content-Type": path.endsWith(".wasm") ? "application/wasm" : "application/gzip",
    "Cache-Control": "public, max-age=31536000, immutable",
  });
  const len = upstream.headers.get("content-length");
  if (len) outHeaders["Content-Length"] = len;
  const resp = new Response(upstream.body, { status: 200, headers: outHeaders });
  ctx.waitUntil(cache.put(cacheKey, resp.clone()));
  return resp;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("method not allowed", { status: 405, headers: baseHeaders() });
    }

    if (path === "/" || path === "/index.html") {
      const target = new URL("/voice/", url); target.search = url.search;
      return Response.redirect(target, 308);
    }
    if (path === "/health") {
      return json({ ok: true, app: "hamed-tools-fa", version: 6, uiLanguages: ["fa","en","ar","tr","ru"],
        tools: { voice: "/voice/" } });
    }
    if (path === "/voice") return Response.redirect(new URL("/voice/", url), 308);

    if (path === "/voice/" || path === "/voice/index.html") return html(VOICE_PAGE, voiceHeaders());
    if (path === "/voice/manifest.webmanifest") {
      return new Response(VOICE_MANIFEST, { headers: voiceHeaders({
        "Content-Type": "application/manifest+json; charset=utf-8", "Cache-Control": "public, max-age=86400" }) });
    }
    if (path === "/voice/icon.svg") {
      return new Response(VOICE_ICON, { headers: voiceHeaders({
        "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=31536000, immutable" }) });
    }
    if (path === "/voice/sw.js") {
      return new Response(VOICE_SW, { headers: voiceHeaders({
        "Content-Type": "text/javascript; charset=utf-8", "Cache-Control": "no-cache",
        "Service-Worker-Allowed": "/voice/" }) });
    }
    if (path === "/voice/health") {
      return json({ ok: true, app: "tinyasr-fa", version: 6, uiLanguages: ["fa","en","ar","tr","ru"], engine: "TinyASR WebAssembly on-device", models: ["fa","en-fa","ar","tr-az","hi-mr-ur","ku","en-ru-uk","en-es-it-pt","fr-de","id-ms","uz","tg","tk","zh","ja","ko"] });
    }
    if (path.startsWith("/voice/")) {
      const assetPath = path.slice("/voice/".length);
      if (Object.prototype.hasOwnProperty.call(UPSTREAM, assetPath)) {
        return asset(request, assetPath, ctx);
      }
    }

    return new Response("not found", {
      status: 404, headers: baseHeaders({ "Content-Type": "text/plain; charset=utf-8" }),
    });
  },
};
