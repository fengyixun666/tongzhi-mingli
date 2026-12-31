const scope=new URL(self.registration.scope), prefix='tz-shell-'+scope.pathname+'|'
const key=prefix+'b52e290481b8c61', paths=["/","/index.html","/app.webmanifest","/icon-192.png","/icon-512.png","/compass.svg","/serif.woff2","/shanshui.webp","/yi.webp","/assets/index-CRsqAzwa.js","/assets/index-D7s-l8RP.css","/assets/friend-wire-Cyh3vuAD.js"].map(path=>new URL(path.slice(1),scope).pathname)
self.addEventListener('install',event=>event.waitUntil(caches.open(key).then(c=>c.addAll(paths)).then(()=>self.skipWaiting())))
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(all=>Promise.all(all.filter(s=>(s.startsWith(prefix)||(scope.pathname==='/'&&/^tz-shell-[0-9a-f]{15}$/.test(s)))&&s!==key).map(s=>caches.delete(s)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',event=>{
 const req=event.request
 const url=new URL(req.url)
 if(req.method!=='GET'||url.origin!==location.origin||!paths.includes(url.pathname))return
 const cached=()=>caches.open(key).then(c=>c.match(url.pathname))
 event.respondWith(req.mode==='navigate'?fetch(req).catch(()=>cached()):cached().then(r=>r||fetch(req)))
})
