const cacheName = 'tevis-cache-v1';
const assets = [
  '/',
  '/tevis-optimizer/index.html',
  '/tevis-optimizer/manifest.json',
  '/tevis-optimizer/icons/icon-192.png',
  '/tevis-optimizer/icons/icon-512.png'
];

// Instala e adiciona arquivos ao cache
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(cacheName).then(cache => cache.addAll(assets))
  );
});

// Intercepta requisições e usa cache se offline
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(res => res || fetch(event.request))
  );
});
