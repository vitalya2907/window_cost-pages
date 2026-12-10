const CACHE='oknoplan-shell-d0faa7a076d95aad';const BASE=new URL('./',self.location.href);const FILES=["assets/AdminPanel-DHiPlSOE.css","assets/AdminPanel-qzuY34D4.js","assets/PublicCalculator-BDvVly0z.js","assets/ResponsiveSelect-CUlBuw-H.js","assets/SharedQuote-9F6g_maD.js","assets/branding-DXNTMB0I.js","assets/contract-pdf-AwTmQLkc.js","assets/crm-accessories-pdf-DC3RI6Ia.js","assets/cutting-pdf-eK0n3h8-.js","assets/es-B2Ox2XMm.js","assets/fontkit.es-BNE78TZN.js","assets/index-Cnbb58bg.js","assets/index-DJ41qA5-.css","assets/installation-drawings-CpW7cX_S.js","assets/manufacturer-images-pdf-Cvz8R1HU.js","assets/manufacturer-offer-pdf-CR4PWa7Y.js","assets/muntins-3X1uf3vV.js","assets/pdf-rELvHkft.js","assets/pdf.worker.min-KjUCs6t_.js","assets/production-drawings-Da0P8THE.js","assets/quote-archive-DZOIaVMC.js","assets/quote-pdf-c3mWM0gJ.js","assets/quote-png-BRapFRVA.js","assets/rolldown-runtime-XKyaHtl9.js","assets/sale-contract-pdf-DhVFfq2O.js","assets/subscription-plans-ByxsI0T-.js","assets/waybill-report-pdf-BPjGLao_.js","assets/window-types-Bw_ePI46.js","index.html","brand/oknoplan.svg","pwa/icon-192.png","pwa/icon-512.png","pwa/maskable-512.png"];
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
