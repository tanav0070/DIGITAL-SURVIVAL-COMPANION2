/* =============================================================
   Digital Survival Companion — Service Worker
   Strategy:
     • App shell (HTML/CSS/JS/icons) pre-cached on install
     • Navigations: network-first, fall back to cached shell offline
     • Same-origin static assets: cache-first, refreshed in background
     • Cross-origin (maps, weather, fonts, tiles): network-only,
       cached opportunistically so the last result shows offline
   Bump CACHE_VERSION whenever you change cached files.
   ============================================================= */
const CACHE_VERSION = 'dsc-v2';
const APP_SHELL = [
  '/',
  '/index.html',
  '/styles.css',
  '/fx.css',
  '/command.css',
  '/script.js',
  '/fx.js',
  '/command.js',
  '/favicon.svg',
  '/manifest.json'
];

// ---- Install: pre-cache the app shell ----
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

// ---- Activate: clean up old caches ----
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k !== CACHE_VERSION).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

// ---- Fetch ----
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;

  // Navigations (HTML pages): network-first → cache fallback → offline shell
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then(res => {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then(c => c.put('/index.html', copy));
          return res;
        })
        .catch(() => caches.match(req).then(r => r || caches.match('/index.html')))
    );
    return;
  }

  // Same-origin static assets: cache-first, refresh in background
  if (sameOrigin) {
    event.respondWith(
      caches.match(req).then(cached => {
        const network = fetch(req)
          .then(res => {
            if (res && res.status === 200) {
              const copy = res.clone();
              caches.open(CACHE_VERSION).then(c => c.put(req, copy));
            }
            return res;
          })
          .catch(() => cached);
        return cached || network;
      })
    );
    return;
  }

  // Cross-origin (weather API, OSM tiles, Overpass, fonts): network,
  // cache the latest good response so it still works offline.
  event.respondWith(
    fetch(req)
      .then(res => {
        if (res && (res.status === 200 || res.type === 'opaque')) {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then(c => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});
