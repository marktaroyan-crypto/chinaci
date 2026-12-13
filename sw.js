// Offline support: try the network first (so updates arrive), fall back to the saved copy.
importScripts("audio/index.js");
const CACHE = "chinaci-v5";
const FILES = ["./", "index.html", "styles.css", "app.js", "data.js", "data-08-15.js", "data-16-23.js", "data-24-31.js", "data-32-40.js", "manifest.json", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "audio/index.js",
  ...Object.values(AUDIO).map(f => "audio/" + f + ".m4a")];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
