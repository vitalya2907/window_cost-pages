const CACHE='oknoplan-shell-c660d03a6ceaa132';const BASE=new URL('./',self.location.href);const FILES=["assets/AdminPanel-BqQ0Nc22.js","assets/AdminPanel-CbdqWJ3s.css","assets/PublicCalculator-Boig6ZXI.js","assets/ResponsiveSelect-CUlBuw-H.js","assets/SharedQuote-BewX7tyX.js","assets/branding-Cwg0HLVB.js","assets/contract-pdf-BdaQNHiR.js","assets/crm-accessories-pdf-BRjAqq9x.js","assets/cutting-pdf-B4IDDX9n.js","assets/es-B2Ox2XMm.js","assets/fontkit.es-BNE78TZN.js","assets/index-DHVhrRIS.js","assets/index-UwpTDZcm.css","assets/installation-drawings-CxXb0hEO.js","assets/manufacturer-images-pdf-Cvz8R1HU.js","assets/manufacturer-offer-pdf-CsdQbfy0.js","assets/muntins-DCUufw-P.js","assets/production-drawings--6t4pdXL.js","assets/quote-archive-DiRm7sji.js","assets/quote-pdf-Cb0vsfzV.js","assets/quote-png-ByCHnR_Y.js","assets/rolldown-runtime-XKyaHtl9.js","assets/sale-contract-pdf-CdB7p91D.js","assets/subscription-plans-ByxsI0T-.js","assets/window-types-Bw_ePI46.js","index.html","brand/oknoplan.svg","pwa/icon-192.png","pwa/icon-512.png","pwa/maskable-512.png"];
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
