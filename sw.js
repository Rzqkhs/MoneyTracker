/* Mani — Service Worker (offline-first)
 * Semua file aplikasi disimpan di cache saat kunjungan pertama, sesudah itu aplikasi
 * jalan tanpa internet. Saat online, file diperbarui diam-diam di latar belakang
 * (stale-while-revalidate), jadi update dari GitHub otomatis muncul di kunjungan berikutnya.
 * Jika daftar file di ASSETS berubah, naikkan CACHE_VERSION.
 */
const CACHE_VERSION = 'v1';
const CACHE = `mani-${CACHE_VERSION}`;

const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './vendor/tailwind.js',
  './vendor/lucide-mini.js',
  './vendor/fonts.css',
  './vendor/fonts/Inter-400.woff',
  './vendor/fonts/Inter-500.woff',
  './vendor/fonts/Inter-600.woff',
  './vendor/fonts/Inter-700.woff',
  './vendor/fonts/JetBrainsMono-400.woff',
  './vendor/fonts/JetBrainsMono-700.woff',
  './icons/logo.svg',
  './icons/favicon.svg',
  './icons/favicon-32.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('mani-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // hanya file milik aplikasi sendiri

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const isPage = req.mode === 'navigate';
    const cached = await cache.match(isPage ? './index.html' : req, { ignoreSearch: true });

    const refresh = fetch(req, { cache: 'no-cache' })
      .then((res) => {
        if (res && res.ok && res.type === 'basic') {
          cache.put(isPage ? './index.html' : req, res.clone());
        }
        return res;
      })
      .catch(() => null);

    if (cached) {
      event.waitUntil(refresh);
      return cached;
    }
    const fresh = await refresh;
    return fresh || (isPage ? cache.match('./index.html') : Response.error());
  })());
});
