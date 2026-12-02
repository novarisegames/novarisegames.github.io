const V='cronomapa-v17',CORE=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./portada.jpg','./portada_en.jpg','./brujula.png','./privacidad.html'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  if(r.mode==='navigate'){ // página: red primero (siempre la última versión), caché si no hay conexión
    e.respondWith(fetch(r).then(x=>{if(x.ok&&/\/(index\.html)?$/.test(new URL(r.url).pathname)){const c=x.clone();caches.open(V).then(h=>h.put('./index.html',c))}return x}).catch(()=>caches.match(r).then(x=>x||caches.match('./index.html'))));return}
  e.respondWith(caches.match(r).then(h=>h||fetch(r).then(x=>{if(x.ok&&(x.type==='basic'||/fonts\.(googleapis|gstatic)\.com|cdn\.jsdelivr\.net/.test(r.url))){const c=x.clone();caches.open(V).then(k=>k.put(r,c))}return x}).catch(()=>h)));
});
