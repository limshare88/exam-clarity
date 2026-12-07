// A deliberately simple, network-first service worker.
//
// ExamPulse is primarily an online app (Supabase auth + live data), so this is not
// an offline-first app shell. It exists so that:
//   1. Chrome/Edge/Android see an active service worker with a fetch handler, which
//      strengthens "Install app" / Add-to-Home-Screen eligibility.
//   2. A dropped connection shows a friendly offline page instead of the browser's
//      own error screen.
//   3. Static, same-origin assets (built JS/CSS, icons) get a fast cache hit on
//      repeat loads once they've been fetched once.
//
// The network is ALWAYS preferred when available, so a new deploy is picked up
// immediately — nothing here can trap a user on a stale cached build the way a
// cache-first strategy could. Cache is only ever a fallback for when the network
// request itself fails.

const CACHE_VERSION = "v1";
const CACHE_NAME = `examppulse-${CACHE_VERSION}`;
const OFFLINE_URL = "/offline.html";

const PRECACHE_URLS = [
  OFFLINE_URL,
  "/manifest.webmanifest",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;

  // Only same-origin GET requests are handled here. Everything else — POSTs,
  // Supabase/API calls, any cross-origin request — goes straight to the network
  // untouched, so auth and live data are never served stale from a cache.
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) {
    return;
  }

  // Page navigations: try the network first; if it fails (offline), fall back to
  // the cached offline page rather than the browser's default error screen.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).catch(() => caches.match(OFFLINE_URL).then((res) => res ?? Response.error())),
    );
    return;
  }

  // Everything else (built JS/CSS, icons, fonts): network first, falling back to
  // whatever was cached from a previous successful fetch of the same URL.
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      })
      .catch(() => caches.match(request).then((cached) => cached ?? Response.error())),
  );
});
