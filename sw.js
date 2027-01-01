/* CARTIOON ANION — resilient cache; never fail install because one optional asset is absent. */
const CACHE='cartioon-anion-v24';
const FILES=[
 './','./index.html','./style.css','./app.js','./archive-bag.js','./sw.js',
 './manifest.webmanifest','./i18n.js','./engine.js',
 './games/star-hawks.html','./games/star-catcher.html','./games/lightning-duel.html',
 './games/light-war.html','./games/giants-arena.html','./space-journey-3d.html',
 './electric-racing.html','./games/neon-road.html','./games/galaxy-tunnel.html',
 './games/dawn-bird.html','./games/dream-tower.html','./games/emerald-snake.html',
 './games/crystal-breaker.html'
];
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await Promise.allSettled(FILES.map(file=>cache.add(file)));
  await self.skipWaiting();
 })());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(key=>key.startsWith('cartioon-anion-')&&key!==CACHE).map(key=>caches.delete(key)));
  await self.clients.claim();
 })());
});
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET'||new URL(request.url).origin!==self.location.origin)return;
 const url=new URL(request.url);
 const core=url.pathname.endsWith('/index.html')||url.pathname.endsWith('/app.js')||url.pathname.endsWith('/style.css')||url.pathname.endsWith('/sw.js');
 if(request.mode==='navigate'||core){
  event.respondWith((async()=>{
   const cache=await caches.open(CACHE);
   try{
    const fresh=await fetch(request,{cache:'no-store'});
    if(fresh.ok)cache.put(request,fresh.clone()).catch(()=>{});
    return fresh;
   }catch(error){
    const cached=await cache.match(request)||await cache.match('./index.html');
    if(cached)return cached;
    throw error;
   }
  })());
  return;
 }
 event.respondWith(caches.match(request).then(cached=>cached||fetch(request)));
});
