const CACHE='solare-v3';
const FILES=['./','./index.html','./manifest.webmanifest','./icone.svg','./css/app.css','./js/min-1.js','./js/min-2.js','./js/min-3.js'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var url=new URL(e.request.url);if(url.origin!==location.origin)return;e.respondWith(caches.match(e.request).then(function(r){return r||fetch(e.request).then(function(resp){var copia=resp.clone();caches.open(CACHE).then(function(c){c.put(e.request,copia).catch(function(){})});return resp}).catch(function(){return caches.match('./index.html')})}))});
