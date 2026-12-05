const CACHE = "pa-tuner-app-f8a1b37e9b0b";
const FILES = ["./assets/index-CfhYq29t.js","./assets/index-rW_v2aG7.css","./assets/worker-DqSV6Y42.js","./icon-180.png","./icon-512.png","./index.html","./manifest.webmanifest"];
// The app opens offline once it has been loaded (Phase 2 plan, build step 12). The build puts two lines above
// this one (vite.config.ts): CACHE, a name made from the built files' contents, and FILES, the list of them.
//
// Every file is served from the cache, the page included, so the app opens at once in a venue with no signal or
// a poor one. A new version is fetched in the background when the phone is online and is used from the next time
// the app is opened; the page shows a note when one has arrived.
"use strict";

// each file fetched afresh, past the browser's own cache; if any fails, nothing is cached
const fill = () => caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" }))));

self.addEventListener("install", (e) => {
  e.waitUntil(fill().then(() => self.skipWaiting()));      // if it fails, the old version stays
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith("pa-tuner-app-") && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  const page = req.mode === "navigate", opts = { cacheName: CACHE, ignoreVary: true };
  e.respondWith((page ? caches.match("./index.html", opts) : caches.match(req, opts)).then((hit) => {
    if (hit) return hit;
    // the page missing means the cache has gone (the browser cleared it, or another site on this address did):
    // filled again in the background, while this load comes from the network
    if (page) e.waitUntil(fill().catch(() => {}));
    return fetch(req);
  }));
});
