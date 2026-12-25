// Keeps the whole app on the device, so lessons open without internet.
// Change VERSION each time you publish new files. Everyone then gets the update on their next visit.
const VERSION = 'namikaze-v3.0';
const FILES = [
  './', './index.html', './js/config.js',
  './assets/favicon-32.png',
  './assets/fonts/atkinson.woff2',
  './assets/fonts/gabarito.woff2',
  './assets/fonts/jetbrains.woff2',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/mark.png',
  './css/app.css',
  './css/labs.css',
  './css/v3.css',
  './js/app.js',
  './js/content/challenges.js',
  './js/content/lessons.js',
  './js/content/office-labs.js',
  './js/content/quizzes.js',
  './js/content/studio.js',
  './js/content/typing-course.js',
  './js/content/web-labs.js',
  './js/core.js',
  './js/data.js',
  './js/labs/check.js',
  './js/labs/code.js',
  './js/labs/computer.js',
  './js/labs/desktop.js',
  './js/labs/doc.js',
  './js/labs/frame.js',
  './js/labs/sheet.js',
  './js/labs/slides.js',
  './js/labs/tidy.js',
  './js/labs/typing.js',
  './js/views/account.js',
  './js/views/messages.js',
  './js/views/plan.js',
  './js/views/practise.js',
  './js/views/student.js',
  './js/views/tutor.js',
  './js/views/typing.js',
  './js/views/wave.js',
  './manifest.webmanifest',
  './vendor/supabase.js',
];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== VERSION && n.startsWith('namikaze')).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // Supabase requests always go to the network.
  if (u.pathname.endsWith('/js/config.js')) { e.respondWith(fetch(e.request).catch(() => caches.match('./js/config.js'))); return; }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).catch(() => e.request.mode === 'navigate' ? caches.match('./index.html') : Response.error())));
});
