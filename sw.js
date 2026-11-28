const CACHE='locales-araucania-v3';
const FILES=['./','./index.html','./manifest.json','./icon.svg','./data_locales.js','./data_calles_1.js','./data_calles_2.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(resp=>{caches.open(CACHE).then(c=>c.put(e.request,resp.clone())).catch(()=>{});return resp;}).catch(()=>caches.match('./index.html'))));});
