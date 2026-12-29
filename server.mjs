import {load} from './feed.mjs'
import http from 'node:http'
import {readFile} from 'node:fs/promises'
let cache, fetched=0, pending
http.createServer(async(req,res)=>{
  res.setHeader('Cache-Control','no-store')
  if(req.url==='/api'){
    if(Date.now()-fetched>290000){
      pending??=load().then(data=>{cache=data;fetched=Date.now()}).catch(console.error).finally(()=>pending=null)
      await pending
    }
    res.writeHead(cache?200:503,{'Content-Type':'application/json'})
    return res.end(JSON.stringify(cache?{...cache,offline:Date.now()-fetched>290000}:{}))
  }
  if(req.url!=='/'){res.writeHead(404);return res.end()}
  res.setHeader('Content-Type','text/html; charset=utf-8')
  res.end(await readFile(new URL('index.html',import.meta.url)))
}).listen(4377,'0.0.0.0')
