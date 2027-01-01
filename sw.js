/* عامل الخدمة لتطبيق «زائر»: يحفظ ملفات التطبيق في الجوال بعد أول فتح،
   فيعمل التطبيق بعدها دون إنترنت. غيّر رقم النسخة كلما عدّلت ملفًا ليُحدَّث المحفوظ. */
const CACHE = 'zaer-v3';
const FILES = [
  './', 'index.html', 'data.json', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/zakaria.svg',
  'fonts/estedad-medium.woff2',
  'fonts/estedad-extrabold.woff2', 'fonts/estedad-black.woff2'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
/* نجرب الشبكة أولًا لنأخذ أحدث نسخة، وإن لم توجد شبكة نأخذ المحفوظ */
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request, {ignoreSearch: true}))
  );
});
