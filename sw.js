// An earlier design registered a cache-first service worker here. This version
// removes it and its caches, so returning visitors stop getting stale files.
const OLD_CACHES = ['ashishsethi-v1', 'static-v1', 'dynamic-v1'];

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(
    Promise.all(OLD_CACHES.map((name) => caches.delete(name)))
      .then(() => self.registration.unregister())
  );
});
