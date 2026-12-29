import {load} from './feed.mjs'
export default {
 async fetch(request,env,ctx){
  const url=new URL(request.url)
  if(request.method!=='GET' && request.method!=='HEAD')return new Response(null,{status:405})
  if(url.pathname!=='/api')return new Response('Not found',{status:404})
  const key=url.origin+'/api'
  const cached=await caches.default.match(key)
  if(cached && Date.now()-Number(cached.headers.get('x-fetched'))<290000)return cached
  try{
   const response=Response.json(await load(),{headers:{'Cache-Control':'public, max-age=0, s-maxage=3600','x-fetched':String(Date.now())}})
   ctx.waitUntil(caches.default.put(key,response.clone()))
   return response
  }catch(error){
   console.error(error.message)
   return cached?Response.json({...await cached.json(),offline:true}):Response.json({},{status:503})
  }
 }
}
