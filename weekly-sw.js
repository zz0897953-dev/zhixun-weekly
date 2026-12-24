// Cache only the public text edition. Never intercept other origins or cache user data.
const cacheName='zhixun-weekly-reader-v1'
const local=new URL('offline.html',self.registration.scope).href
async function refresh(){
 const res=await fetch(local,{cache:'no-store'})
 if(!res.ok||!res.headers.get('content-type')?.includes('text/html'))return
 const html=await res.clone().text()
 if(!html.includes('<main>')||!html.includes('离线阅读')||!html.includes('</html>'))return
 await (await caches.open(cacheName)).put(local,res)
}
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()))
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
self.addEventListener('message',event=>{if(event.data==='update-weekly')event.waitUntil(refresh().catch(()=>{}))})
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.mode!=='navigate'||req.method!=='GET')return
 const path=new URL(req.url)
 path.search='';path.hash=''
 if(!['','index.html','article.html','archive.html','offline.html'].some(s=>new URL(s,self.registration.scope).href===path.href))return
 event.respondWith((async()=>{
  const saved=await (await caches.open(cacheName)).match(local)
  if(!saved)return fetch(req)
  const online=fetch(req).then(r=>r.status>=500?saved:r).catch(()=>saved)
  return Promise.race([online,new Promise(resolve=>setTimeout(()=>resolve(saved),6500))])
 })())
})
