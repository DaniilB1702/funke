const CACHE = 'funke-v10';
const FILES = ['./', 'index.html', 'content.js?v=9', 'content-more.js?v=9', 'content-read.js?v=9', 'content-a2.js?v=9', 'words-1.js?v=9', 'words-2.js?v=9', 'words-3.js?v=9', 'words-forms.js?v=9', 'stories.js?v=9', 'explain-1.js?v=9', 'explain-2.js?v=9', 'app.js?v=9', 'plus.js?v=9', 'teach.js?v=9', 'manifest.webmanifest', 'icon.svg', 'icon-180.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request)));
});
