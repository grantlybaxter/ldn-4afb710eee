/* Network first, falling back to the last saved copy, so the plan still opens without a signal. */
var C='ldn-v4',CORE=['./','index.html','data.json','routes.json','transit.json','manifest.json','icon-192.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(CORE)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  var keep=u.origin===location.origin||/cdnjs\.cloudflare\.com|fonts\.(googleapis|gstatic)\.com/.test(u.host);if(!keep)return;
  e.respondWith((u.origin===location.origin?fetch(r.url,{cache:'no-cache'}):fetch(r)).then(function(res){if(res&&(res.ok||res.type==='opaque')){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)})}return res}).catch(function(){return caches.match(r,{ignoreSearch:u.origin===location.origin}).then(function(m){return m||caches.match('index.html')})}))});
