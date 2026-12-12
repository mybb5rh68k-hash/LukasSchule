// Offline-Cache: zeigt sofort die gespeicherte Version und lädt im Hintergrund Updates
const CACHE = 'englisch-v1';
const FILES = ['./', 'index.html', 'css/app.css?v=1', 'js/vocab.js?v=1', 'js/grammar.js?v=1', 'js/listening.js?v=1', 'js/pictures.js?v=1', 'js/phrases.js?v=1', 'js/app.js?v=1', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request);
    const net = fetch(e.request).then(r => { if (r.ok && (new URL(e.request.url).origin === location.origin || /fonts\.(googleapis|gstatic)/.test(e.request.url))) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
