/* =============================================================================
   Klangraum – Service Worker
   Speichert die App-Dateien und die CDN-Bibliotheken im Cache, damit die App
   offline startet. Die Musik selbst liegt in IndexedDB und wird hier nicht
   berührt (Wiedergabe läuft über Blob-URLs, die nie über das Netz gehen).

   Nach Änderungen an index.html: CACHE-Version erhöhen, damit Nutzer das
   Update bekommen (die neue Version ist ab dem übernächsten Start aktiv).
   ============================================================================= */
const CACHE = 'klangraum-v1';

const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png'
];
const CDN = [
  'https://cdnjs.cloudflare.com/ajax/libs/jsmediatags/3.9.5/jsmediatags.min.js',
  'https://cdn.jsdelivr.net/npm/sortablejs@1.15.2/Sortable.min.js'
];

/* Installation: App-Shell vollständig, CDN-Dateien "best effort" cachen */
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(APP_SHELL);
    await Promise.allSettled(CDN.map(url => cache.add(new Request(url, { mode: 'cors' }))));
    await self.skipWaiting();
  })());
});

/* Aktivierung: alte Cache-Versionen entfernen */
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

/* Abrufe: "Stale-while-revalidate" – sofort aus dem Cache antworten,
   im Hintergrund aktualisieren. Navigationen fallen offline auf index.html zurück. */
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const isSameOrigin = url.origin === self.location.origin;
  const isCdn = CDN.includes(req.url);
  if (!isSameOrigin && !isCdn) return;
  if (req.headers.has('range')) return;   // Teilanfragen nicht cachen

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(req, { ignoreSearch: req.mode === 'navigate' })
      || (req.mode === 'navigate' ? await cache.match('./index.html') : undefined);

    const network = fetch(req).then(res => {
      if (res && res.ok && (res.type === 'basic' || res.type === 'cors')) cache.put(req, res.clone());
      return res;
    }).catch(() => undefined);

    if (cached) { event.waitUntil(network); return cached; }
    const res = await network;
    return res || new Response('Offline', { status: 503, statusText: 'Offline' });
  })());
});
