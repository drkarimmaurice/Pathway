self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method==='POST'&&u.pathname.endsWith('/share')){
    e.respondWith((async()=>{
      try{const f=await e.request.formData();const files=f.getAll('media');const c=await caches.open('shared');let i=0;
        for(const x of files){if(x&&x.size)await c.put(new Request('./shared/'+Date.now()+'-'+(i++)),new Response(x,{headers:{'content-type':x.type||'application/octet-stream'}}))}
      }catch(err){}
      return Response.redirect('./#inbox',303);
    })());
  }
});
