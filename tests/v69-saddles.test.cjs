const {test}=require('node:test'),assert=require('node:assert/strict'),{JSDOM}=require('jsdom')
const html=require('fs').readFileSync('index.html','utf8')
const checks=[
 ["What pipe is 9.05 inches OD?",/8″ DI/],
 ["I need a Ford brass saddle for 2-inch IPS PVC",/2.375.*outlet size/],
 ["I need a Ford brass saddle for 2-inch IPS PVC with a 3/4 inch CC tap",/S70-203/],
 ["I measured a pipe at 9.05 inches outside diameter, what could it be?",/8″ DI/],
 ['S70-203',/S70-203.*2.375.*3\/4″ CC/s],
 ['Ford S71-307',/2″ IP/],
 ['S70-307',/HOLD/],
 ['S912-804',/two-piece.*9.05.*1″ IP/s],
 ['S70-203-I',/HOLD/],
 ['2 inch IPS PVC brass saddle 3/4 inch CC',/S70-203/],
 ['8 inch C900 brass saddle 1 inch CC',/S90-804.*S902-804/s],
 ['8 inch C900 S912 saddle 1 inch CC',/HOLD/],
 ['3 inch IPS PVC brass saddle 2 inch CC',/HOLD/],
 ['FC202-690-CC3',/FC202-690-CC3.*6.90.*3\/4/s],
 ['9.05 OD C900 FC202 saddle 1 inch CC',/FC202-905-CC4/],
 ['9.04 OD C900 FC202 saddle 1 inch CC',/HOLD/],
 ['I measured a pipe at 9.05 inches outside diameter',/8″ DI.*C900.*DIPS.*cast iron/s],
 ['8.625 OD',/8″ IPS PVC/],
 ['OD 4.215',/4″ SDR35/],
 ['1.125 OD',/1″ Copper/],
 ['9.049 OD',/No exact/],
 ['all USA fittings S70-203',/USA REQUIRED.*S70-203/s]
]
for(const [q,re] of checks)for(const url of [true,false])test((url?'URL ':'Button ')+q,()=>{
 const w=new JSDOM(html,{runScripts:'dangerously',url:'https://fixture.invalid/?v=assembly69%0A'+(url?'&q='+encodeURIComponent(q):'')}).window,d=w.document
 try{if(!url){d.querySelector('#q').value=q;d.querySelector('button.primary').click()}
 assert.match(d.querySelector('#out').textContent,re)}finally{w.close()}
})
test('All 115 catalog entries round trip through Find Part',()=>{
 const ids=html.match(/const brass69=new Set\('([^']+)'/)[1].split(' ')
 assert.equal(new Set(ids).size,115)
 const w=new JSDOM(html,{runScripts:'dangerously',url:'https://fixture.invalid/'}).window,d=w.document
 try{for(const id of ids){
  d.querySelector('#q').value=id;d.querySelector('button.primary').click()
  const text=d.querySelector('#out').textContent
  assert.ok(text.startsWith(id+' •'),id)
  assert.doesNotMatch(text,/undefined|NaN|HOLD/)
 }}finally{w.close()}
})
