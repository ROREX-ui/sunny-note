/* SUNNY NOTE V18 offline cache & safe in-app update service worker */
const CACHE_NAME = 'sunny-note-v35.3-20261230';
const SHELL_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './manifest.webmanifest',
  './favicon.png',
  './apple-touch-icon.png',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './assets/sunny-glass-aodai.png',
  './assets/sunny-glass-vietjet.png',
  './assets/sunny-mascot-full.png',
  './assets/sunny-mascot-vietjet.png',
  './assets/sunny-vietjet-bust.png',
  './assets/sunny-avatar.png',
  './assets/sunny-point-right.png',
  './js/app.js?v=353',
  './js/store.js?v=353',
  './js/ink.js?v=353',
  './js/shapes.js?v=353',
  './js/extras.js?v=353',
  './js/vocab_bank.js?v=353',
  './js/study_data.js?v=353',
  './js/study_tracing.js?v=353',
  './js/golf.js?v=353',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_ASSETS).catch(() => {})),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)),
    )).then(() => self.clients.claim()),
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (_) { return; }
  if (url.origin !== self.location.origin) return;

  // Always prefer network for live API, recordings, and version check
  if (url.pathname.includes('/api/') || url.pathname.includes('/recordings/') || url.pathname.endsWith('version.json')) {
    event.respondWith(
      fetch(req).catch(() => caches.match(req)),
    );
    return;
  }

  // Network-first with cache fallback so updates apply promptly while still working offline
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy).catch(() => {}));
        }
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html'))),
  );
});
