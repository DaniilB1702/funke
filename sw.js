const CACHE = 'funke-v11';
const FILES = ['./', 'index.html', 'content.js?v=10', 'content-more.js?v=10', 'content-read.js?v=10', 'content-a2.js?v=10', 'words-1.js?v=10', 'words-2.js?v=10', 'words-3.js?v=10', 'words-forms.js?v=10', 'examples-1.js?v=10', 'examples-2.js?v=10', 'stories.js?v=10', 'explain-1.js?v=10', 'explain-2.js?v=10', 'app.js?v=10', 'plus.js?v=10', 'teach.js?v=10', 'manifest.webmanifest', 'icon.svg', 'icon-180.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request)));
});
