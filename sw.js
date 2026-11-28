const CACHE='locales-araucania-v6';
const FILES=['./','./index.html','./manifest.json','./icon.svg','./data_locales.js','./data_calles_1.js','./data_calles_2.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
// Primero la red (versión nueva si hay conexión); si no hay, la copia guardada.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(
    fetch(e.request).then(resp=>{
      if(resp&&resp.ok){const copia=resp.clone();caches.open(CACHE).then(c=>c.put(e.request,copia)).catch(()=>{});}
      return resp;
    }).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html')))
  );
});
