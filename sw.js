const CACHE = 'private-japan-ledger-japan-trip-ledger-2026-11-30-v6';
const PREFIX = 'private-japan-ledger-japan-trip-ledger-';
const LEGACY = new Set(['private-japan-ledger-2026-11-29-v2', 'private-japan-ledger-2026-11-30-v3']);
const ASSETS = ['./', './index.html', './ledger.enc.json', './manifest.webmanifest', './icon192.png', './icon512.png'].map(path => new URL(path, self.registration.scope).href);
const ALLOWED = new Set(ASSETS);
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE && (key.startsWith(PREFIX) || LEGACY.has(key))).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  url.search = '';
  url.hash = '';
  const cacheKey = url.href;
  if (!ALLOWED.has(cacheKey)) return;
  const response = fetch(event.request);
  event.waitUntil(response.then(async result => {
    if (result.ok) await (await caches.open(CACHE)).put(cacheKey, result.clone());
  }).catch(() => {}));
  event.respondWith(response.catch(async () => (await (await caches.open(CACHE)).match(cacheKey)) || Response.error()));
});
