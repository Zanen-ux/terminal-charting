// Service worker mínimo: permite instalar la terminal como aplicación.
// No guarda datos de mercado ni scripts: todo se pide siempre a la red, así las
// versiones nuevas llegan igual que antes. Solo si no hay conexión al abrir la
// app muestra la última página principal guardada.
const SHELL_CACHE = "charting-shell-v1";

self.addEventListener("install", event => {
  event.waitUntil(caches.open(SHELL_CACHE).then(c => c.add("./")).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== SHELL_CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.mode !== "navigate") return; // APIs, scripts e imágenes: sin intervenir.
  event.respondWith(
    fetch(req)
      .then(res => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(SHELL_CACHE).then(c => c.put("./", copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match("./").then(r => r || Response.error()))
  );
});
