const CACHE='oknoplan-shell-aa336d07cac2d84e';const BASE=new URL('./',self.location.href);const FILES=["assets/AdminPanel-BezgAze6.js","assets/AdminPanel-DHiPlSOE.css","assets/PublicCalculator-dKY8qVFt.js","assets/ResponsiveSelect-CIBGCNvL.js","assets/SharedQuote-DdQZYZeH.js","assets/branding-DXNTMB0I.js","assets/contract-pdf-Cy6kYM1y.js","assets/crm-accessories-pdf-DyMfY8cE.js","assets/cutting-pdf-GXZpSr2o.js","assets/es-DeX1PeIG.js","assets/fontkit.es-D8K30r-F.js","assets/index-DGyNu0rj.js","assets/index-Ik5YB4f5.css","assets/installation-drawings-B7h49kl_.js","assets/manufacturer-images-pdf-CAkpoT9u.js","assets/manufacturer-offer-pdf-DDEV49OH.js","assets/pane-filling-BFrGs9WO.js","assets/pdf-rELvHkft.js","assets/pdf.worker.min-KjUCs6t_.js","assets/product-visuals-BPfnxdyG.js","assets/production-drawings-BehT6jAI.js","assets/quote-archive-DZOIaVMC.js","assets/quote-pdf-DfUF89ul.js","assets/quote-png-BRapFRVA.js","assets/rolldown-runtime-WkwZ5CU-.js","assets/sale-contract-pdf-bvQKtJFL.js","assets/subscription-plans-BOXH0Q03.js","assets/waybill-report-pdf-3xlIntN_.js","assets/window-types-Bw_ePI46.js","index.html","brand/oknoplan.svg","pwa/icon-192.png","pwa/icon-512.png","pwa/maskable-512.png"];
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
