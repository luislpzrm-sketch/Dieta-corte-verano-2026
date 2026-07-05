const CACHE_NAME = "dieta-definicion-v6";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.webmanifest",
  "./assets/icon-180.png",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/02.jpeg",
  "./assets/03.jpeg",
  "./assets/04.jpeg",
  "./assets/05.jpeg",
  "./assets/06.jpeg",
  "./assets/07.jpeg",
  "./assets/08.jpeg",
  "./assets/09.jpeg",
  "./assets/10.jpeg",
  "./assets/WhatsApp Image 2026-07-05 at 11.37.37.jpeg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    )
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
