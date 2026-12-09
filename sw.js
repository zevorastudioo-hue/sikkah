const C='sikkah-v4';
const ASSETS=['./','./index.html','./manifest.json','./icon.svg','./leaflet.js','./leaflet.css','./maplibre-gl.js','./maplibre-gl.css','./rtl.js','./rail.json'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(C);await Promise.all(ASSETS.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})));await self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 let u;try{u=new URL(e.request.url)}catch(_){return}
 if(u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp)).catch(()=>{});return r}).catch(async()=>{
  const m=await caches.match(e.request,{ignoreSearch:true});
  return m||(await caches.match('./index.html'))||Response.error();
 }));
});
