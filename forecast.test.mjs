import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import test from 'node:test'
const script=readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
new Function(script)
const outlook=new Function(script.slice(script.indexOf('function outlook'),script.indexOf('function countdown'))+'return outlook')()
test('48-hour forecast bands and announcement priority',()=>{
 for(const [low,high,label] of [[0,24,'Unlikely'],[25,49,'Possible'],[50,74,'Likely'],[75,100,'Very likely']]){
  for(const n of [low,high]){
   assert.equal(outlook(n,false),label+' in the next 48 hours')
   assert.equal(outlook(n,true),null)
  }
 }
 for(const n of [null,undefined,-1,101])assert.equal(outlook(n,false),null)
})
