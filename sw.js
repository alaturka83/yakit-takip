// Yakıt Takip — çevrimdışı çalışma için service worker
const CACHE = 'yakit-takip-v12';
const SHELL = ['./', './index.html', './config.js', './themes.css', './themes.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './banner.jpg', './banner.js'];
// Tema yazı tipleri: biri inmezse kurulum yine tamamlanır
const FONTS = ['./fonts/archivo-latin-ext.woff2', './fonts/archivo-latin.woff2', './fonts/barlow-latin-500.woff2', './fonts/barlow-latin-700.woff2', './fonts/barlow-latin-ext-500.woff2', './fonts/barlow-latin-ext-700.woff2', './fonts/bitter-latin-ext.woff2', './fonts/bitter-latin.woff2', './fonts/dseg7.woff2', './fonts/jost-latin-ext.woff2', './fonts/jost-latin.woff2', './fonts/overpass-latin-ext.woff2', './fonts/overpass-latin.woff2', './fonts/oxanium-latin-ext.woff2', './fonts/oxanium-latin.woff2', './fonts/plex-latin-500.woff2', './fonts/plex-latin-700.woff2', './fonts/plex-latin-ext-500.woff2', './fonts/plex-latin-ext-700.woff2', './fonts/redhat-latin-ext.woff2', './fonts/redhat-latin.woff2', './fonts/saira-latin-500.woff2', './fonts/saira-latin-700.woff2', './fonts/saira-latin-ext-500.woff2', './fonts/saira-latin-ext-700.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL).then(() => Promise.allSettled(FONTS.map(f => c.add(f))))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Uygulama dosyaları: önce ağ (güncel sürüm gelsin), yoksa önbellek
  if (url.origin === self.location.origin) {
    e.respondWith(
      fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
        return res;
      }).catch(() => caches.match(req).then(r => r || caches.match('./index.html')))
    );
    return;
  }

  // Firebase ve Excel kütüphaneleri: önce önbellek
  if (url.hostname === 'www.gstatic.com' || url.hostname === 'cdnjs.cloudflare.com' || url.hostname === 'cdn.jsdelivr.net') {
    e.respondWith(
      caches.match(req).then(r => r || fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
        return res;
      }))
    );
  }
  // Diğer istekler (Firebase veritabanı vb.) olduğu gibi geçer
});
