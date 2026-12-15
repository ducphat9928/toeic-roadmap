'use strict';
/* Service worker: lưu toàn bộ app vào máy để mở được cả khi không có server/mạng.
   Có mạng (server đang chạy) → luôn lấy bản mới nhất rồi cập nhật bộ nhớ đệm. */
const CACHE = 'toeic-app-v14';
const AUDIO = 'toeic-audio-v1';
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/style.css',
  'js/app.js',
  'js/content-listening-more.js',
  'js/content-reading-more.js',
  'js/content-extra.js',
  'js/content.js',
  'js/data.js',
  'js/lessons.js',
  'js/path-data.js',
  'js/path.js',
  'js/practice.js',
  'js/voicepack.js',
  'js/review.js',
  'js/sync.js',
  'js/lookup.js',
  'js/extras.js',
  'js/boost.js',
  'js/dict-extra.js',
  'js/vocab600.js',
  'img/photos/apron-smile.jpg',
  'img/photos/bench-newspaper.jpg',
  'img/photos/bike-repair.jpg',
  'img/photos/bikes-wall.jpg',
  'img/photos/bookshelf-reach.jpg',
  'img/photos/carry-board.jpg',
  'img/photos/chefs-stove.jpg',
  'img/photos/conference-table.jpg',
  'img/photos/cooking-demo.jpg',
  'img/photos/hammer-worker.jpg',
  'img/photos/handshake.jpg',
  'img/photos/harbor.jpg',
  'img/photos/library-book.jpg',
  'img/photos/mountain-photo.jpg',
  'img/photos/office-typing.jpg',
  'img/photos/painting-wall.jpg',
  'img/photos/park-bench.jpg',
  'img/photos/patio.jpg',
  'img/photos/presentation.jpg',
  'img/photos/rain-run.jpg',
  'img/photos/roof-workers.jpg',
  'img/photos/subway-platform.jpg',
  'img/photos/subway-station.jpg',
  'img/photos/train-arriving.jpg',
  'img/photos/two-laptops.jpg',
  'img/photos/workshop.jpg',
  'icons/app.ico',
  'icons/icon-192.png',
  'icons/logo-96.png',
  'icons/icon-512.png'
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE && k !== AUDIO).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  const u = new URL(req.url);
  if (req.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/')) return; // API đồng bộ: luôn đi mạng, không cache
  // giọng AI thu sẵn: lấy từ bộ nhớ đệm riêng trước (file không đổi), chưa có thì tải rồi lưu lại
  if (u.pathname.includes('/audio/') && u.pathname.endsWith('.mp3')) {
    e.respondWith(caches.open(AUDIO).then((c) => c.match(req).then((hit) => hit || fetch(req).then((res) => { if (res.ok) c.put(req, res.clone()); return res; }))));
    return;
  }
  e.respondWith(fetch(req).then((res) => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match('index.html'))));
});
