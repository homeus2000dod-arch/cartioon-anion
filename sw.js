const CACHE='cartioon-anion-v11';
const FILES=['./','./index.html','./style.css','./app.js','./archive-bag.js','./sw.js','./favicon.ico','./favicon.png','./manifest.webmanifest','./assets/cartioon-anion-logo-animated.webp'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));});
