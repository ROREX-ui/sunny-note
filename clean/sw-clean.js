/* SUNNY NOTE Clean Edition — network-first with offline cache fallback */
const CACHE_NAME = 'sunny-note-clean-v35.3-20261230';
const SHELL_ASSETS = [
  './',
  './index.html',
  './manifest-clean.webmanifest',
  '../styles.css?v=353',
  '../favicon.png',
  '../apple-touch-icon.png',
  '../icon-192.png',
  '../icon-512.png',
  '../icon-maskable-512.png',
  '../assets/sunny-glass-aodai.png',
  '../assets/sunny-glass-vietjet.png',
  '../assets/sunny-mascot-full.png',
  '../assets/sunny-mascot-vietjet.png',
  '../assets/sunny-vietjet-bust.png',
  '../assets/sunny-avatar.png',
  '../assets/sunny-point-right.png',
  '../js/app.js?v=353',
  '../js/store.js?v=353',
  '../js/ink.js?v=353',
  '../js/shapes.js?v=353',
  '../js/extras.js?v=353',
  '../js/vocab_bank.js?v=353',
  '../js/study_data.js?v=353',
  '../js/study_tracing.js?v=353',
  '../js/golf.js?v=353',
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(SHELL_ASSETS).catch(() => {})).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('sunny-note-clean-') && k !== CACHE_NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (_) { return; }
  if (url.origin !== self.location.origin) return;
  if (url.pathname.includes('/api/')) return;
  e.respondWith(
    fetch(req).then((res) => {
      if (res && res.ok) {
        const cp = res.clone();
        caches.open(CACHE_NAME).then((c) => c.put(req, cp).catch(() => {}));
      }
      return res;
    }).catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
  );
});
