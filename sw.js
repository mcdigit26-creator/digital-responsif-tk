const CACHE_NAME = 'pengasuhan-digital-v14';

// File inti wajib agar aplikasi langsung terbuka offline
const CORE_ASSETS = [
  './',
  './index.html',
  './anak.html',
  './admin.html',
  './notif-sound.js',
  './manifest.json',
  './manifest-anak.json',
  './icon-192.png',
  './icon-512.png'
];

// Aset konten terbaru (Modul PDF & 11 Flashcard bolak-balik)
const CONTENT_ASSETS = [
  './modul_edukasi.pdf',
  './flashcard-1-depan.jpg',  './flashcard-1-belakang.jpg',
  './flashcard-2-depan.jpg',  './flashcard-2-belakang.jpg',
  './flashcard-3-depan.jpg',  './flashcard-3-belakang.jpg',
  './flashcard-4-depan.jpg',  './flashcard-4-belakang.jpg',
  './flashcard-5-depan.jpg',  './flashcard-5-belakang.jpg',
  './flashcard-6-depan.jpg',  './flashcard-6-belakang.jpg',
  './flashcard-7-depan.jpg',  './flashcard-7-belakang.jpg',
  './flashcard-8-depan.jpg',  './flashcard-8-belakang.jpg',
  './flashcard-9-depan.jpg',  './flashcard-9-belakang.jpg',
  './flashcard-10-depan.jpg', './flashcard-10-belakang.jpg',
  './flashcard-11-depan.jpg', './flashcard-11-belakang.jpg',
  './ilustrasi-kognitif.jpg',
  './ilustrasi-bahasa.jpg',
  './ilustrasi-motorik.jpg',
  './ilustrasi-seni.jpg',
  './ilustrasi-sosial.jpg',
  './ilustrasi-harian.jpg'
];

// Tahap Install: Simpan file inti & aset konten ke cache
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await cache.addAll(CORE_ASSETS);
      // Simpan PDF & gambar flashcard secara individual agar tidak menggagalkan install jika ada 1 file yang belum ada
      await Promise.allSettled(
        CONTENT_ASSETS.map((url) =>
          cache.add(url).catch(() => console.warn('Lewati cache:', url))
        )
      );
    })
  );
  self.skipWaiting();
});

// Tahap Activate: Hapus otomatis cache versi lama
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    })
  );
  self.clients.claim();
});

// Tahap Fetch: Network-First untuk aplikasi & konten, abaikan API Supabase
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const requestUrl = new URL(event.request.url);

  // Abaikan non-http dan permintaan API Supabase agar data selalu live
  if (!requestUrl.protocol.startsWith('http')) return;
  if (requestUrl.hostname.includes('supabase.co')) return;

  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        if (networkResponse && (networkResponse.status === 200 || networkResponse.type === 'opaque')) {
          const responseClone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseClone).catch(() => {});
          });
        }
        return networkResponse;
      })
      .catch(() => {
        return caches.match(event.request).then((cachedResponse) => {
          if (cachedResponse) return cachedResponse;
          if (event.request.mode === 'navigate') {
            return caches.match('./index.html');
          }
        });
      })
  );
});
