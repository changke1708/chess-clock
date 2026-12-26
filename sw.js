const V='clock-2',F=['./','index.html','manifest.webmanifest','icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('clock-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
var keep=(q,r)=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(V).then(x=>x.put(q,c))}return r};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate')e.respondWith(fetch(q).then(r=>r.ok?keep('./',r):r).catch(()=>caches.match('./')));
  else if(u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.match(q).then(h=>h||fetch(q).then(r=>keep(q,r))));
});
