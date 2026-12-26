const nameV='arm-fitness-v171',files=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png',...['app.js','style.css','illustrations.js','config.js','cloud.js'].map(x=>'./'+x+'?v=171')]
self.oninstall=e=>e.waitUntil(caches.open(nameV).then(c=>c.addAll(files)).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>/^arm-fitness-v\d+$/.test(k)&&k!==nameV).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
self.onfetch=e=>{
 const r=e.request
 if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return
 if(new URL(r.url).pathname.endsWith('/sw.js'))return; e.respondWith(caches.open(nameV).then(async c=>(await c.match(r.mode==='navigate'?'./index.html':r))||fetch(r)))
}
