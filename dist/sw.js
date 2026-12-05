const CACHE='between-lines-e52358bd60b56419';
const FILES=["./", "./index.html", "./build/site-ba32fcd46739d0cb.js", "./build/site-9e8f978e19565193.css", "./assets/city.png", "./assets/moon.png", "./assets/summer.png", "./assets/salon.png", "./assets/audio/riviera.wav", "./assets/audio/mercato.wav", "./assets/audio/shore.wav", "./assets/story-props/contract.webp", "./assets/story-props/manuscript.webp", "./assets/story-props/market.webp", "./assets/story-props/notebook.webp", "./assets/story-props/pass.webp", "./assets/story-props/portrait.webp", "./assets/story-props/poster.webp", "./assets/story-props/ticket.webp", "./assets/story-props/vendor.webp", "./assets/full-length/anna.webp", "./assets/full-length/bianchi.webp", "./assets/full-length/city-father.webp", "./assets/full-length/city-mark.webp", "./assets/full-length/city-nina.webp", "./assets/full-length/city-vera.webp", "./assets/full-length/citycoat.webp", "./assets/full-length/citytweed.webp", "./assets/full-length/citywine.webp", "./assets/full-length/coral.webp", "./assets/full-length/couture.webp", "./assets/full-length/friend.webp", "./assets/full-length/ivory.webp", "./assets/full-length/kirill.webp", "./assets/full-length/linen.webp", "./assets/full-length/maria.webp", "./assets/full-length/marta.webp", "./assets/full-length/moon-dispatcher.webp", "./assets/full-length/moon-eva.webp", "./assets/full-length/moon-ren.webp", "./assets/full-length/moon-voronova.webp", "./assets/full-length/moonblue.webp", "./assets/full-length/moonpearl.webp", "./assets/full-length/moonwork.webp", "./assets/full-length/producer.webp", "./assets/full-length/rose.webp", "./assets/full-length/sasha.webp", "./assets/full-length/silk.webp", "./assets/fitting/citycoat.webp", "./assets/fitting/citytweed.webp", "./assets/fitting/citywine.webp", "./assets/fitting/coral.webp", "./assets/fitting/couture.webp", "./assets/fitting/ivory.webp", "./assets/fitting/linen.webp", "./assets/fitting/moonblue.webp", "./assets/fitting/moonpearl.webp", "./assets/fitting/moonwork.webp", "./assets/fitting/rose.webp", "./assets/fitting/silk.webp", "./assets/traits/city-eye.svg", "./assets/traits/city-linked-rings.svg", "./assets/traits/city-loupe.svg", "./assets/traits/orbital-bulb.svg", "./assets/traits/orbital-chevrons.svg", "./assets/traits/orbital-pulse.svg", "./assets/traits/riviera-fist.svg", "./assets/traits/riviera-quill.svg", "./assets/traits/riviera-sun.svg", "./assets/ornaments/bookmark.svg", "./assets/ornaments/pearl.svg", "./assets/fonts/great-vibes.ttf", "./assets/ornaments/wine-velvet.webp", "./assets/ornaments/chantilly.webp", "./assets/ornaments/theatre-counter.webp", "./assets/ornaments/maiolica-border.svg"];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 // Do not populate a new release from the browser's old HTTP cache.
 await Promise.all(FILES.map(async path=>{const response=await fetch(new Request(path,{cache:'reload'}));if(!response.ok)throw Error('Missing release file: '+path);await cache.put(path,response)}));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 // Retain previously viewed art for offline reading while retiring old application code.
 const cache=await caches.open(CACHE);
 for(const key of await caches.keys())if(key.startsWith('between-lines-')&&key!==CACHE){const old=await caches.open(key);for(const request of await old.keys())if(new URL(request.url).pathname.includes('/assets/')){if(!await cache.match(request))await cache.put(request,await old.match(request))}await caches.delete(key)}
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 if(new URL(event.request.url).pathname.startsWith('/api/'))return;
 if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  const immutable=new URL(event.request.url).pathname.includes('/build/site-');
  if(immutable){const hit=await cache.match(event.request);if(hit)return hit}
  try{const response=await fetch(event.request,{cache:'no-cache'});if(response.ok)await cache.put(event.request,response.clone());return response}
  catch{const hit=await cache.match(event.request);if(hit)return hit;if(event.request.mode==='navigate'){const shell=await cache.match('./index.html');if(shell)return shell}return new Response('Offline resource unavailable',{status:503})}
 })());
});
