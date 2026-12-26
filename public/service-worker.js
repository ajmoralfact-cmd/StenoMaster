/**
 * StenoMaster Service Worker — v15.5
 * Zero-Cache / Auto-Purging Service Worker
 * Ensures all users get fresh updates immediately without manual hard refresh or cache clear.
 * API calls and admin portal pages are NEVER intercepted — native browser networking handles them.
 */

const CACHE_NAME = 'stenomaster-v18.0-assets';
const ALWAYS_NETWORK = ['/api/', '/uploads/', '/admin', 'admin.html', 'admin.js'];

self.addEventListener('install', (event) => {
  // Skip waiting immediately — activate new SW without waiting for old clients to close
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            console.log('[SW v15.5] Deleting obsolete cache:', key);
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch handler:
// 1. Non-GET requests (POST, PUT, DELETE, PATCH): NEVER intercept. Let browser handle natively.
// 2. API endpoints and Admin routes: NEVER intercept. Let browser handle natively.
// 3. HTML, JS, and CSS: network first with no-store to ensure latest code, no stale cache.
// 4. Static media/fonts: network first, cache fallback.
self.addEventListener('fetch', (event) => {
  const req = event.request;

  if (req.method !== 'GET') {
    return;
  }

  const url = req.url;

  // API calls, admin portal, uploads: strictly native browser network
  const isAlwaysNetwork = ALWAYS_NETWORK.some((p) => url.includes(p));
  if (isAlwaysNetwork) {
    return;
  }

  let parsedUrl;
  try {
    parsedUrl = new URL(url);
  } catch (e) {
    return;
  }

  const isVersionedAsset =
    /\.(js|css)(\?.*)?$/.test(parsedUrl.pathname + parsedUrl.search) &&
    parsedUrl.searchParams.has('v');
  const isImmutableMedia =
    parsedUrl.pathname.startsWith('/assets/') ||
    parsedUrl.pathname === '/manifest.json';

  // Smart Cache-First for versioned (?v=...) JS/CSS bundles and /assets/
  if (isVersionedAsset || isImmutableMedia) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) => {
        return cache.match(req).then((cached) => {
          if (cached) return cached;
          return fetch(req).then((res) => {
            if (res && res.ok && res.type === 'basic') {
              const resClone = res.clone();
              // Prune older ?v= entries for the same pathname so cache stays small
              cache.keys().then((keys) => {
                keys.forEach((oldReq) => {
                  try {
                    const oldUrl = new URL(oldReq.url);
                    if (oldUrl.pathname === parsedUrl.pathname && oldReq.url !== req.url) {
                      cache.delete(oldReq);
                    }
                  } catch (err) {}
                });
              });
              cache.put(req, resClone);
            }
            return res;
          });
        });
      })
    );
    return;
  }

  // Network-First for HTML routes and unversioned files so ?v=... tags stay fresh
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok && res.type === 'basic' && req.mode === 'navigate') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return res;
      })
      .catch(() => {
        return caches.match(req).then((cached) => {
          if (cached) return cached;
          if (req.mode === 'navigate' || url.match(/\.(html)(\?.*)?$/)) {
            return new Response('Offline — please reconnect and refresh.', {
              status: 503,
              headers: { 'Content-Type': 'text/plain' }
            });
          }
          return Response.error();
        });
      })
  );
});
