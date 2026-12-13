const C='seisou-v13';const F=["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "thumbs.jpg", "shapes.json", "klee.woff2", "klee-b.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(caches.open(C).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>{
 if(r.mode==='navigate'){return fetch(r).then(res=>{if(res.ok)c.put('index.html',res.clone());return res}).catch(()=>hit||c.match('index.html'))}
 return hit||fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res})})))});
