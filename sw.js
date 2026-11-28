// Service worker DompetKu: membuat aplikasi bisa dibuka tanpa internet.
// Aplikasi memakai library dari internet (Tailwind, Chart.js, Lucide, font Inter).
// Pertama kali dibuka harus ONLINE agar semuanya tersimpan; setelah itu bisa offline.
// Jika Anda mengubah file aplikasi, naikkan versi (v1 -> v2) agar HP memuat yang terbaru.
var CACHE = 'dompetku-v1';
var LOCAL = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(LOCAL); }));
  self.skipWaiting();
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; })
        .map(function (k) { return caches.delete(k); }));
    })
  );
  self.clients.claim();
});

// Ambil dari cache dulu (cepat & offline), sambil memperbarui cache di belakang layar.
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var url = new URL(e.request.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  e.respondWith(
    caches.open(CACHE).then(function (cache) {
      return cache.match(e.request).then(function (hit) {
        var network = fetch(e.request).then(function (res) {
          if (res && (res.ok || res.type === 'opaque')) cache.put(e.request, res.clone());
          return res;
        }).catch(function () { return hit || cache.match('./index.html'); });
        return hit || network;
      });
    })
  );
});
