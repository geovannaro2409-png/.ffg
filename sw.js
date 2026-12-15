const C='caderno-v3',F='caderno-fontes-v1',A=['./','index.html','manifest.webmanifest','config.js','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(A.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==F).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){e.respondWith(caches.open(F).then(c=>c.match(r).then(m=>{const n=fetch(r).then(res=>{c.put(r,res.clone());return res}).catch(()=>m);return m||n})));return}
if(u.origin!==location.origin)return;
const keep=res=>{if(res&&res.ok){const k=res.clone();caches.open(C).then(c=>c.put(r,k))}return res},hit=()=>caches.match(r,{ignoreSearch:true});
if(r.mode==='navigate'){e.respondWith(new Promise(ok=>{let d=0;const fin=m=>{if(!d&&m){d=1;ok(m)}},t=setTimeout(()=>hit().then(m=>fin(m)),3500);
fetch(r,{cache:'no-cache'}).then(res=>{clearTimeout(t);fin(keep(res))}).catch(()=>{clearTimeout(t);hit().then(m=>m||caches.match('index.html')).then(m=>{if(m)fin(m);else{d=1;ok(Response.error())}})})}));return}
e.respondWith(hit().then(m=>{const n=fetch(r,{cache:'no-cache'}).then(keep).catch(()=>null);return m||n.then(x=>x||Response.error())}))});
