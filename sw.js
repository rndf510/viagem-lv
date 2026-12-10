// Las Vegas de bolso: guarda o app no celular para abrir sem internet.
// Para publicar uma versão nova, troque o número abaixo.
const C='lvb-v6';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('lvb-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);if(u.origin!==location.origin)return;
 const key=r.mode==='navigate'?'./':r;
 const net=fetch(r).then(res=>{if(res.ok&&res.type==='basic'){const cp=res.clone();caches.open(C).then(c=>c.put(key,cp))}return res});
 e.waitUntil(net.then(()=>{},()=>{}));
 e.respondWith(caches.match(key,{ignoreSearch:true}).then(hit=>hit||net));
});
