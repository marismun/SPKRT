/* Service worker: membuat aplikasi bisa dibuka tanpa internet.
   PENTING: ubah angka VERSION setiap kali Anda mengganti file aplikasi (spkrt.html dsb.),
   supaya HP petugas mengambil pembaruan. */
var VERSION = "spkrt-v2";
var ASSETS = ["spkrt.html", "manifest.webmanifest", "vendor/docx.umd.js",
  "fonts/plus-jakarta-sans-latin-400-normal.woff2", "fonts/plus-jakarta-sans-latin-500-normal.woff2",
  "fonts/plus-jakarta-sans-latin-600-normal.woff2", "fonts/plus-jakarta-sans-latin-700-normal.woff2",
  "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/apple-touch-icon.png"];
var URLS = ASSETS.map(function (a) { return new URL(a, self.registration.scope).href; });

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(ASSETS); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf("spkrt-") === 0 && k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var req = e.request; if (req.method !== "GET") return;
  var url = new URL(req.url); url.search = ""; url.hash = "";
  if (url.origin !== self.location.origin || URLS.indexOf(url.href) < 0) return;   // halaman lain (mis. index.html) tidak disentuh
  e.respondWith(caches.open(VERSION).then(function (cache) {
    return cache.match(url.href).then(function (hit) {
      var net = fetch(req).then(function (r) { if (r && r.ok) cache.put(url.href, r.clone()); return r; }).catch(function () { return null; });
      return hit || net.then(function (r) { return r || new Response("Tidak ada koneksi dan berkas belum tersimpan.", { status: 503 }); });
    });
  }));
});
