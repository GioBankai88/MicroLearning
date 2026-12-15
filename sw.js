const C = "mystash-v1";

self.addEventListener("install", ev => {
  self.skipWaiting();
  ev.waitUntil(caches.open(C).then(c => c.addAll(["./", "./index.html", "./manifest.json", "./contenuti.js"])));
});

self.addEventListener("activate", ev => ev.waitUntil(self.clients.claim()));

// Risponde subito dalla cache e intanto scarica la versione nuova:
// dopo un aggiornamento su GitHub basta aprire l'app due volte.
self.addEventListener("fetch", ev => {
  if (ev.request.method !== "GET") return;
  ev.respondWith(
    caches.open(C).then(async c => {
      const cached = await c.match(ev.request, { ignoreSearch: true });
      const net = fetch(ev.request)
        .then(r => {
          if (r.ok && new URL(ev.request.url).origin === location.origin) c.put(ev.request, r.clone());
          return r;
        })
        .catch(() => cached);
      return cached || net;
    })
  );
});
