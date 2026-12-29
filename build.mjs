import {mkdir,writeFile,copyFile} from 'node:fs/promises'
const root='.cloudflare/output/v1',dir=root+'/workers/default'
for(const sub of ['assets','bundle'])await mkdir(dir+'/'+sub,{recursive:true})
await copyFile('index.html',dir+'/assets/index.html')
for(const file of ['worker.mjs','feed.mjs'])await copyFile(file,dir+'/bundle/'+file)
await writeFile(root+'/config.json',JSON.stringify({buildContext:{isPreview:false}}))
await writeFile(dir+'/worker.config.json',JSON.stringify({
 name:'codex-reset-simple',compatibilityDate:'2026-12-01',workersDev:true,previewUrls:false,
 manifest:{type:'partial',mainModule:'worker.mjs',modules:{}}
}))
