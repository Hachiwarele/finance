const cacheName='manerium-test-8'
const files=['./','icon.png','app.webmanifest','../course.js','../style.css?v=6','test.css?v=8','sea.webp','harbor.webp','prints.webp',
 ...['year','academy','reef','lab','record','extra','tide','port','museum','voyage','test'].map(n=>n+'.js?v=8'),
 ...['2','3','guide','reef','ocean','animals','machine'].map(n=>'../'+n+'.webp'),
 ...['life','rare','sea'].flatMap((s,i)=>Array.from({length:[6,5,3][i]},(_,k)=>s+k+'.webp'))]
const paths=files.map(f=>new URL(f,self.location).pathname)
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('manerium-test-')&&k!==cacheName)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||u.origin!==self.location.origin)return
 const i=paths.indexOf(u.pathname.replace(/\/index\.html$/,'/'))
 if(i<0)return
 e.respondWith((async()=>{
 const c=await caches.open(cacheName)
 if(i===0||u.search!==new URL(files[i],self.location).search){
  try{const r=await fetch(e.request,{cache:'no-cache'});if(r.ok)return r}catch{}
 }
 return (await c.match(files[i]))||fetch(e.request)
 })())
})
