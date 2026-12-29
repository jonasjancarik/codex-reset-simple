export async function load(){
  const [f,t]=await Promise.all(['forecast','timeline'].map(async name=>{
    const r=await fetch('https://codex-reset.com/api/'+name,{signal:AbortSignal.timeout(9000)})
    if(!r.ok) throw Error(r.status)
    return r.json()
  }))
  const events=t.events.filter(e=>e.type==='reset' && e.scope==='global' && e.confirmed===true && !e.preview && !e.banked_grant)
    .map(e=>({at:e.effective_at||e.observed_at||e.announced_at,url:e.url}))
    .filter(e=>Date.parse(e.at)<=Date.now()).sort((a,b)=>Date.parse(b.at)-Date.parse(a.at))
  const updated=Math.min(Date.parse(f.updated_at),Date.parse(t.updated_at))
  if(!updated || !events.length || !Date.parse(f.last_reset_at)) throw Error('Incomplete feed')
  return {updated,events:events.slice(0,20),last:f.last_reset_at,signal:f.mode==='announced'?f.official_signal:null,
    day:f.probabilities.model_24h,two:f.probabilities.model_48h}
}
