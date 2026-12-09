const CACHE='arm-fitness-v11';
const ASSETS=[
  "./",
  "./index.html",
  "./style.css",
  "./app.js",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./.nojekyll",
  "./assets/illustrations/classic-biceps-curl.svg",
  "./assets/illustrations/close-grip-dumbbell-bench-press.svg",
  "./assets/illustrations/close-grip-push-up.svg",
  "./assets/illustrations/concentration-curl.svg",
  "./assets/illustrations/cross-body-hammer-curl.svg",
  "./assets/illustrations/hammer-curl.svg",
  "./assets/illustrations/lying-french-press.svg",
  "./assets/illustrations/one-arm-overhead-triceps-extension.svg",
  "./assets/illustrations/seated-supinating-curl.svg",
  "./assets/illustrations/simultaneous-biceps-curl.svg",
  "./assets/illustrations/triceps-kickback.svg",
  "./assets/illustrations/two-hand-overhead-triceps-extension.svg",
  "./assets/animations/classic-biceps-curl.svg",
  "./assets/animations/close-grip-dumbbell-bench-press.svg",
  "./assets/animations/close-grip-push-up.svg",
  "./assets/animations/concentration-curl.svg",
  "./assets/animations/cross-body-hammer-curl.svg",
  "./assets/animations/hammer-curl.svg",
  "./assets/animations/lying-french-press.svg",
  "./assets/animations/one-arm-overhead-triceps-extension.svg",
  "./assets/animations/seated-supinating-curl.svg",
  "./assets/animations/simultaneous-biceps-curl.svg",
  "./assets/animations/triceps-kickback.svg",
  "./assets/animations/two-hand-overhead-triceps-extension.svg"
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('arm-fitness-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== location.origin) return;

  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request).then(response => {
        const copy = response.clone();
        caches.open(CACHE).then(cache => cache.put('./index.html', copy));
        return response;
      }).catch(() => caches.match('./index.html'))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
      const copy = response.clone();
      caches.open(CACHE).then(cache => cache.put(event.request, copy));
      return response;
    }).catch(() => Response.error()))
  );
});
