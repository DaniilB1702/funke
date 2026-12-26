const CACHE = 'funke-v14';
const FILES = ['./', 'index.html', 'content.js?v=13', 'content-more.js?v=13', 'content-read.js?v=13', 'content-a2.js?v=13', 'words-1.js?v=13', 'words-2.js?v=13', 'words-3.js?v=13', 'words-forms.js?v=13', 'examples-1.js?v=13', 'examples-2.js?v=13', 'stories.js?v=13', 'explain-1.js?v=13', 'explain-2.js?v=13', 'books-1.js?v=13', 'books-2.js?v=13', 'books-lex.js?v=13', 'books-parse.js?v=13', 'reise.js?v=13', 'reise-2.js?v=13', 'post-2.js?v=13', 'app.js?v=13', 'plus.js?v=13', 'read.js?v=13', 'zeit.js?v=13', 'teach.js?v=13', 'manifest.webmanifest', 'icon.svg', 'icon-180.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request)));
});
