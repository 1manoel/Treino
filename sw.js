// Guarda o app no celular para funcionar sem internet.
const CACHE = 'treino12-v2';
const FILES = [
  './', 'index.html', 'manifest.webmanifest',   'barlow-latin-400-normal.woff2', 'barlow-latin-500-normal.woff2',
  'barlow-latin-600-normal.woff2', 'barlow-latin-700-normal.woff2',
  'barlow-condensed-latin-600-normal.woff2', 'barlow-condensed-latin-700-normal.woff2',
  'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, {ignoreSearch: true}).then(hit => hit || fetch(e.request).then(res => {
      if (res.ok && new URL(e.request.url).origin === location.origin) {
        const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match('index.html')))
  );
});
