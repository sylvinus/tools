const CACHE_NAME = 'editpdf-v1';
const PRECACHE_URLS = [
  './',
  './lib/pdf.min.mjs',
  './lib/pdf.worker.min.mjs',
  './lib/pdf-lib.min.js',
  './lib/DancingScript.woff2',
  './lib/Caveat.woff2',
  './lib/Pacifico.woff2',
  './lib/GreatVibes.woff2'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    fetch(e.request)
      .then(response => {
        const clone = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(e.request, clone));
        return response;
      })
      .catch(() => caches.match(e.request))
  );
});
