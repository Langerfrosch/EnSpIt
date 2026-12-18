/* Startet die App sofort vom Gerät und hält sie im Hintergrund aktuell.
   Bei einer neuen App-Version ändert sich VERSION. Dann lädt das Handy alle Dateien frisch und schaltet komplett um. */
const VERSION = 'wortleitung-2026-12-18-6';
const fresh = u => new Request(u, { cache: 'no-cache' });
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(VERSION), r = await fetch(fresh('./')); if (!r.ok) throw new Error('offline');
  const html = await r.clone().text(), files = [...html.matchAll(/(?:src|href)="([^":]+)"/g)].map(m => m[1]);
  await c.addAll([...new Set(files)].map(fresh)); await c.put('./', r); await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('wortleitung') && k !== VERSION) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const key = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith((async () => {
    const c = await caches.open(VERSION), hit = await c.match(key, { ignoreSearch: true });
    const net = fetch(fresh(key === './' ? './' : e.request.url)).then(r => { if (r.ok) c.put(key, r.clone()); return r; });
    if (hit) { e.waitUntil(net.catch(() => { })); return hit; }
    return net;
  })());
});
