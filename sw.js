// Opens the app from the saved copy, so it works offline, and refreshes that copy in the background for next time.
self.addEventListener('install', e => e.waitUntil(caches.open('kairos').then(cache => cache.add('./'))));

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const fresh = fetch(e.request).then(res => {
    if (res.ok) {
      const copy = res.clone();
      caches.open('kairos').then(cache => cache.put(e.request, copy));
    }
    return res;
  });
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith(caches.match(e.request).then(saved => saved || fresh));
});
