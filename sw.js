// offline app: every file the viewer fetches is kept here. Online it always takes the fresh copy (so updates show at once);
// offline it falls back to the kept one.
const CACHE = "anatomy-viewer";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith("http")) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })
    .then(r => r || (e.request.mode === "navigate" ? caches.match(new URL("./", self.registration.scope).href) : null))
    .then(r => r || Response.error())));
});
