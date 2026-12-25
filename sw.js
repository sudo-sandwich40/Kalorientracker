// Startet aus dem Cache (auch offline) und holt im Hintergrund die neue Fassung für den nächsten Start.
const C='kalorien-2',F=['./','manifest.json','icon.png','zxing.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('kalorien-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
const key=e.request.mode==='navigate'?'./':e.request;
e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(key),net=fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(key,r.clone());return r});if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
