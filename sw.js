// FGI Expense Manager v4.1 — Service Worker (100% offline, koi CDN nahi)
const CACHE_NAME = 'fgi-expense-v6';
const ASSETS = [
  './', './index.html', './manifest.json',
  './icon-192x192.png', './icon-512x512.png', './apple-touch-icon.png', './icon.svg',
  './fonts/fonts.css',
  './fonts/poppins-latin-400-normal.woff2', './fonts/poppins-latin-500-normal.woff2', './fonts/poppins-latin-600-normal.woff2',
  './fonts/poppins-latin-700-normal.woff2', './fonts/poppins-latin-800-normal.woff2',
  './lib/jspdf.umd.min.js', './lib/jspdf.plugin.autotable.min.js', './lib/html2canvas.min.js',
  './lib/pdf.min.js', './lib/pdf.worker.min.js'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// App page: pehle network (naya version foran), internet na ho to cache. Baqi files: cache pehle.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => { const c = r.clone(); caches.open(CACHE_NAME).then(x => x.put('./index.html', c)); return r; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(r => {
    if (r && r.status === 200 && new URL(req.url).origin === location.origin) { const c = r.clone(); caches.open(CACHE_NAME).then(x => x.put(req, c)); }
    return r;
  })));
});
