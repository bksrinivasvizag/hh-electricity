// Keeps the app's own files on the device so it opens without internet.
// Always tries the network first, so a new version is picked up when online.
// Meter data is not handled here; the app keeps it in IndexedDB.
// The Ledger app lives on the same web address, so only caches named hh-electricity-* are touched here.
const PREFIX = 'hh-electricity-';
const CACHE = PREFIX + 'v1';
const FILES = ['./', 'index.html', 'config.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE).map(key => caches.delete(key))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== location.origin) return;
  const scope = new URL(self.registration.scope);
  const path = url.pathname.startsWith(scope.pathname) ? url.pathname.slice(scope.pathname.length) : null;
  const isPage = request.mode === 'navigate';
  if (!isPage && (path === null || !FILES.includes(path))) return;
  const key = isPage ? './' : path;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(request);
      if (response.ok) await cache.put(key, response.clone());
      return response;
    } catch {
      // The Ledger app's cache clean-up may have removed this cache: open it again next time online.
      return (await cache.match(key)) || Response.error();
    }
  })());
});
