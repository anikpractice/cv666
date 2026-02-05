// Service Worker for CV666 - Offline Support & Caching
// Version: 1.2.0

const CACHE_NAME = 'cv666-static-v3';
const RUNTIME_CACHE = 'cv666-runtime-v3';

// 1. Files to cache immediately (Local files)
const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/images/hero-banner.webp',
  '/images/logo.png',
  '/images/fav-icon.png',
  '/images/icon-192x192.png'
  // Add other local images here if needed
];

// 2. Install Event
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('[Service Worker] Pre-caching static assets');
        return cache.addAll(PRECACHE_URLS);
      })
      .then(() => self.skipWaiting())
  );
});

// 3. Activate Event (Cleanup old caches)
self.addEventListener('activate', event => {
  const currentCaches = [CACHE_NAME, RUNTIME_CACHE];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return cacheNames.filter(cacheName => !currentCaches.includes(cacheName));
    }).then(cachesToDelete => {
      return Promise.all(cachesToDelete.map(cacheToDelete => {
        console.log('[Service Worker] Deleting old cache:', cacheToDelete);
        return caches.delete(cacheToDelete);
      }));
    }).then(() => self.clients.claim())
  );
});

// 4. Fetch Event (The Logic)
self.addEventListener('fetch', event => {
  const requestUrl = new URL(event.request.url);

  // Strategy A: Handle Cross-Origin (CDNs for Tailwind & Fonts)
  // We want to cache these so the site looks good offline
  if (requestUrl.origin !== self.location.origin) {
    if (
      requestUrl.hostname.includes('cdn.tailwindcss.com') || 
      requestUrl.hostname.includes('fonts.googleapis.com') || 
      requestUrl.hostname.includes('fonts.gstatic.com')
    ) {
      event.respondWith(
        caches.match(event.request).then(cachedResponse => {
          return cachedResponse || fetch(event.request).then(response => {
            return caches.open(RUNTIME_CACHE).then(cache => {
              // Cache the CDN response
              cache.put(event.request, response.clone());
              return response;
            });
          });
        })
      );
      return; 
    }
    // If it's another external link (like analytics), do not cache
    return;
  }

  // Strategy B: HTML Navigation Requests (Network-First)
  if (event.request.mode === 'navigate' || event.request.headers.get('accept')?.includes('text/html')) {
    event.respondWith(
      fetch(event.request).then(networkResponse => {
        return caches.open(RUNTIME_CACHE).then(cache => {
          cache.put(event.request, networkResponse.clone());
          return networkResponse;
        });
      }).catch(() => {
        return caches.match(event.request) || caches.match('/index.html');
      })
    );
    return;
  }

  // Strategy C: Other Local Files (Stale-While-Revalidate)
  event.respondWith(
    caches.match(event.request).then(cachedResponse => {
      const fetchPromise = fetch(event.request).then(networkResponse => {
        return caches.open(RUNTIME_CACHE).then(cache => {
          cache.put(event.request, networkResponse.clone());
          return networkResponse;
        });
      }).catch(() => {
        // Optional: offline fallback
      });

      return cachedResponse || fetchPromise;
    })
  );
});