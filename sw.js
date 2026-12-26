const CACHE = 'funke-v13';
const FILES = ['./', 'index.html', 'content.js?v=12', 'content-more.js?v=12', 'content-read.js?v=12', 'content-a2.js?v=12', 'words-1.js?v=12', 'words-2.js?v=12', 'words-3.js?v=12', 'words-forms.js?v=12', 'examples-1.js?v=12', 'examples-2.js?v=12', 'stories.js?v=12', 'explain-1.js?v=12', 'explain-2.js?v=12', 'books-1.js?v=12', 'books-2.js?v=12', 'books-lex.js?v=12', 'books-parse.js?v=12', 'reise.js?v=12', 'app.js?v=12', 'plus.js?v=12', 'read.js?v=12', 'zeit.js?v=12', 'teach.js?v=12', 'manifest.webmanifest', 'icon.svg', 'icon-180.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request)));
});
