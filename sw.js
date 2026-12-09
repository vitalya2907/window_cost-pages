const CACHE='oknoplan-shell-daba86adf03fe766';const BASE=new URL('./',self.location.href);const FILES=["assets/AdminPanel-Bji7NV5P.css","assets/AdminPanel-COfPnJNv.js","assets/PublicCalculator-BRKjTM9h.js","assets/ResponsiveSelect-CUlBuw-H.js","assets/SharedQuote-DmFLfT0G.js","assets/branding-Cwg0HLVB.js","assets/contract-pdf-crp16ymV.js","assets/crm-accessories-pdf-D5E-YSks.js","assets/cutting-pdf-Ck8Kd-Xo.js","assets/es-B2Ox2XMm.js","assets/fontkit.es-BNE78TZN.js","assets/index-CTiDs03P.css","assets/index-re-gx9Kg.js","assets/installation-drawings-DkxsxiO6.js","assets/manufacturer-images-pdf-Cvz8R1HU.js","assets/manufacturer-offer-pdf-BDfzNV7d.js","assets/muntins-DCUufw-P.js","assets/production-drawings-CjAmmU6p.js","assets/quote-archive-DiRm7sji.js","assets/quote-pdf-CfMI0cda.js","assets/quote-png-ByCHnR_Y.js","assets/rolldown-runtime-XKyaHtl9.js","assets/sale-contract-pdf-BlPvsAod.js","assets/subscription-plans-CoSa2rxf.js","assets/window-types-Bw_ePI46.js","index.html","brand/oknoplan.svg","pwa/icon-192.png","pwa/icon-512.png","pwa/maskable-512.png"];
// Static application files only. API responses, accounts and orders never enter Cache Storage.
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(FILES.map(file=>new Request(new URL(file,BASE),{cache:'reload'})));})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('oknoplan-shell-')&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==BASE.origin||!url.pathname.startsWith(BASE.pathname)||url.pathname==='/api'||url.pathname.startsWith('/api/'))return;
 if(request.mode==='navigate'){
  // Only serve the shell offline. An online response, including 401/404, stays authoritative.
  event.respondWith(fetch(request).catch(async()=>{const cache=await caches.open(CACHE);return await cache.match(new URL('index.html',BASE))||Response.error();}));return;
 }
 const relative=url.pathname.slice(BASE.pathname.length);
 if(!relative.startsWith('assets/')&&!relative.startsWith('brand/')&&!relative.startsWith('pwa/'))return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE),saved=await cache.match(request);if(saved)return saved;const response=await fetch(request);if(response.ok&&response.type==='basic')await cache.put(request,response.clone());return response;})());
});
