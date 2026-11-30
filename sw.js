const CACHE_NAME = 'leo-market-v1';
const urlsToCache = [
  '/leo-market-angola/',
  '/leo-market-angola/index.html',
  '/leo-market-angola/manifest.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});
