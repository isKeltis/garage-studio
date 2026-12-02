// Insert Coin · service worker: funciona sin conexión y se actualiza solo
const V='ic-v8';
const CORE=['./','index.html','style.css','data.js','sprites.js','room.js','game.js','manifest.webmanifest',
 'img/g13.webp','img/logo.webp','img/key.webp','img/room0.webp','img/room1.webp','img/room2.webp','img/room3.webp',
 'img/desk0.webp','img/desk1.webp','img/desk2.webp','img/desk3.webp','img/chair0.webp','img/chair1.webp',
 'img/icon-192.png','img/icon-512.png','img/apple-touch-icon.png','img/favicon.png',
 'img/d_plant.webp','img/d_coffee.webp','img/d_sofa.webp','img/d_arcade.webp','img/d_vend.webp','img/d_troph.webp',...Array.from({length:23},(_,i)=>'img/covers/c'+i+'.webp'),'audio/title.mp3','audio/office.mp3','audio/synth.mp3','audio/epic.mp3'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;const url=new URL(req.url);
 const ok=url.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);if(!ok)return;
 // devuelve lo guardado al instante y actualiza en segundo plano
 e.respondWith(caches.open(V).then(c=>c.match(req,{ignoreSearch:true}).then(hit=>{
  const net=fetch(req).then(res=>{if(res&&(res.status===200||res.type==='opaque'))c.put(req,res.clone()).catch(()=>{});return res}).catch(()=>hit);
  return hit||net})))});
