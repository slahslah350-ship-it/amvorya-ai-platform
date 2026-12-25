const CACHE="amvorya-v6-3.0";
/* catalog-data.js/catalog.js: runtime-cached on first lazy load, not precached */
const ASSETS=["./","index.html","styles.css","app.js","engine.js","nabras.js","catalog-data.js","catalog.js","manifest.webmanifest","icon.svg","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
  // Stale-while-revalidate: instant from cache, refreshed in background; offline still works.
  e.respondWith(caches.match(e.request).then(hit=>{
    const net=fetch(e.request).then(r=>{
      if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}
      return r;
    }).catch(()=>hit||(e.request.mode==="navigate"?caches.match("index.html"):Response.error()));
    return hit||net;
  }));
});
