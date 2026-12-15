const {test}=require('node:test')
const assert=require('node:assert/strict')
const {readFileSync}=require('node:fs')
const {join}=require('node:path')
const {JSDOM}=require('jsdom')
const html=readFileSync(join(__dirname,'..','index.html'),'utf8')
for(const url of [true,false])for(const [q,coupling,expected] of [
 ['1" cts poly by 1" cts poly with stiffeners',true,/2 stiffener inserts to verify/],
 ['1" cts poly by 1" cts poly coupling with stiffeners',true,/2 stiffener inserts to verify/],
 ['1" cts poly by 1" cts poly coupling without stiffeners',true,null],
 ['1" CTS copper by 1" CTS copper coupling with stiffeners',true,/verify which ends are plastic/i],
 ['1" CTS poly by 3/4" CTS poly with stiffeners',false,/confirm both sizes/i]
])test((url?'URL: ':'Find Part: ')+q,()=>{
 const w=new JSDOM(html,{runScripts:'dangerously',url:'https://fixture.invalid/'+(url?'?q='+encodeURIComponent(q):'')}).window
 try {
  const d=w.document
  if(!url){d.querySelector('#q').value=q;d.querySelector('button.primary').click()}
  const result=d.querySelector('#out').textContent
  if(coupling)assert.match(result,/C44-44-NL/)
  else assert.doesNotMatch(result,/C44-44-NL/)
  if(expected)assert.match(result,expected)
  else assert.doesNotMatch(result,/stiffener inserts to verify/)
  if(expected?.source==='2 stiffener inserts to verify'){
   assert.match(result,/DR9 → INSERT-52; DR11 → INSERT-82-200/)
   assert.match(result,/No insert selected/)
  }else assert.doesNotMatch(result,/INSERT-\d/)
 }finally{w.close()}
})

for(const path of ['URL','Find Part'])test('1 in CTS insert picks use confirmed DR independently ('+path+')',()=>{
 const q='1" cts poly by 1" cts poly with stiffeners'
 const w=new JSDOM(html,{runScripts:'dangerously',url:'https://fixture.invalid/'+(path==='URL'?'?q='+encodeURIComponent(q):'')}).window
 try{
  const d=w.document
  if(path==='Find Part'){d.querySelector('#q').value=q;d.querySelector('button.primary').click()}
  const a=d.querySelector('[aria-label="Poly end 1 tubing DR"]'),b=d.querySelector('[aria-label="Poly end 2 tubing DR"]'),r=d.querySelector('#out [role="status"]')
  const select=(el,v)=>{el.value=v;el.dispatchEvent(new w.Event('change'))}
  assert.match(r.textContent,/No insert selected/)
  select(a,'9');assert.match(r.textContent,/No insert selected/)
  select(b,'9');assert.match(r.textContent,/2 × INSERT-52\b/)
  select(b,'11');assert.match(r.textContent,/End 1: 1 × INSERT-52; End 2: 1 × INSERT-82-200/)
  select(a,'11');assert.match(r.textContent,/2 × INSERT-82-200/)
  select(a,'');assert.match(r.textContent,/No insert selected/)
  assert.doesNotMatch(r.textContent,/INSERT-/)
 }finally{w.close()}
})
