// 1분 쉼표 오프라인 저장. 파일을 바꾸면 VERSION을 올려요.
const VERSION='rest-v8';
const FILES=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png',
 './sounds/fire.mp3','./sounds/rain.mp3','./sounds/stream.mp3','./sounds/path_piano.mp3','./sounds/waves.mp3','./sounds/crickets.mp3'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(r=>{
    if(r.ok&&(r.type==='basic'||e.request.url.includes('fonts.g'))){const cp=r.clone();caches.open(VERSION).then(c=>c.put(e.request,cp))}
    return r;
  }).catch(()=>hit)));
});
