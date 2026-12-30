// RPS Hybrid Arena — Production Service Worker
// Network-first for HTML/JS (so updates land immediately), cache-first for static media/models.
const CACHE_NAME = 'rps-hybrid-arena-v7';
const PRECACHE_URLS = [
  './',
  './index.html',
  './training.html',
  './career.html',
  './manifest.json',
  './favicon.ico',
  './css/tailwind.min.css',
  './css/solo-pages.css',
  './css/app.css',
  './assets/icons/logo.png',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './js/studio-voice-tracks.js',
  './js/progression.js',
  './js/training.js',
  './js/career.js',
  './js/character-engine-core.js',
  './js/character-engine-render.js',
  './js/character-engine-controls.js',
  './js/app.js',
  './js/onboarding.js',
  './js/ui-fx.js',
  './js/home-hub.js',
  './js/tutorial-profile.js',
  './js/ai.js',
  './js/classifier.js',
  './js/hybridClassifier.js',
  './js/ruleBasedClassifier.js',
  './js/features.mjs'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isStaticAsset = /\.(png|jpg|jpeg|webp|ico|mp3|bin|json|css)$/i.test(url.pathname) && !url.pathname.endsWith('manifest.json');
  if (isStaticAsset) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((resp) => {
          if (resp && resp.ok) {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          }
          return resp;
        });
      })
    );
    return;
  }

  // Network-first for HTML & JS scripts
  event.respondWith(
    fetch(req)
      .then((resp) => {
        if (resp && resp.ok) {
          const copy = resp.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy));
        }
        return resp;
      })
      .catch(() => caches.match(req))
  );
});
