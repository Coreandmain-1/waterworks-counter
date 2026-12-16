const assert=require('node:assert/strict'),{test}=require('node:test'),{JSDOM}=require('jsdom')
const html=require('fs').readFileSync('index.html','utf8')
const cts='1 inch CTS poly DR11 by 1 inch CTS poly DR11 with stiffeners'
const ips='3/4 inch IPS poly DR9 by 3/4 inch IPS poly DR11 with stiffeners'
const service='8 inch C900 main FC202 saddle 1 inch IPT tap 1 inch CTS poly DR11 service Ballcorp CTS pack joint through Minneapolis curb stop CTS pack joint both ends all connections equal'
const checks=[
 [service.replace("IPT","IPT thread"),/FC202-905-IP4.*2 × INSERT-82-200/s],
 [service.replace("1 inch IPT","IPT"),/confirm tap size/,/FB1100|INSERT-/],
 [ips+" both ends",/HOLD/,/INSERT-/],
 [service+" reclaimed",/HOLD/,/FB1100|INSERT-/],
 ['Three 6 inch MJ caps for C900 with EBAA, bolts and gaskets',/^Pipe .*C900.*3 × MJ cap.*3 × Standard.*18 × T-head.*3 × Restraint.*2006PV/s],
 ['6 inch MJ 90, ductile iron both ends, no restraints, bolts and gaskets',/DUCTILE IRON.*1 × MJ 90.*2 × Standard.*12 × T-head/s,/Restraint gland|MEGALUG/],
 [cts,/C44-44-NL.*End 1.*0.909.*End 2.*2 × INSERT-82-200/s,/INSERT-52/],
 [ips,/End 1.*DR9.*INSERT-71.*End 2.*DR11.*INSERT-52.*1 × INSERT-71.*1 × INSERT-52/s,/C77-/],
 ['Decode S70-204',/2.375.*1″ CC/s],
 ['IPS poly DR11 3/4 inch by IPS poly DR9 3/4 inch with stiffeners',/End 1.*INSERT-52.*End 2.*INSERT-71/s],
 ['1 inch CTS poly DR11 coupling with stiffeners',/2 × INSERT-82-200/],
 ['1 inch CTS poly DR11 stiffener',/1 × INSERT-82-200/],
 [cts.replace('DR11','DR9'),/1 × INSERT-52.*1 × INSERT-82-200/s,/C44-/],
 [cts.replace('DR11','DR13'),/HOLD/,/INSERT-/],
 [cts.replace('DR11',''),/HOLD/,/INSERT-/],
 [cts.replace('1 inch','3/4 inch'),/HOLD/,/INSERT-/],
 [cts.replace('with','without'),/HOLD/,/INSERT-/],
 [cts+' ID 0.5',/HOLD/,/INSERT-/],
 ['all USA fittings '+cts,/USA REQUIRED.*C44-44-NL/s],
 [service,/Main.*9.05.*FC202-905-IP4.*Service line.*FB1100-4-NL.*B44-444M-NL.*2 × INSERT-82-200/s],
 [service.replace('IPT','CC'),/FC202-905-CC4.*FB1000-4-NL/s],
 [service.replace('IPT','CC IPT'),/HOLD/,/FC202-|INSERT-/],
 [service.replace('1 inch IPT','3/4 inch IPT'),/IP3.*Hold accessories/s,/INSERT-|FB1100/],
 ['8 inch C900 main FC202 saddle 1 inch CC tap 1 inch IPS poly service through curb stop',/FC202-905-CC4.*DR9.*2 × INSERT-72-DR9/s,/B44-/],
 ['8 inch C900 main FC202 saddle 1 inch CC tap 1 inch PVC service through curb stop',/FC202-905-CC4.*1 inch pvc/s,/INSERT-/],
 ['8 inch C900 main 1 inch copper service saddle through curb stop',/copper service/,/INSERT-/],
 ['8 inch MJ tee one end C900 and two ends IPS',/1 × Standard.*2 × Transition.*18 × T-head/s],
 ['8 inch MJ tee one end C900 and one end IPS',/conflict/,/T-head/]
]
for(const [q,ok,bad] of checks)for(const url of [true,false])test((url?'URL ':'button ')+q,()=>{
 const w=new JSDOM(html,{runScripts:'dangerously',url:'https://fixture.invalid/?v=assembly70%0A'+(url?'&q='+encodeURIComponent(q):'')}).window,d=w.document
 try{
  if(!url){d.querySelector('#q').value=q;d.querySelector('button.primary').click()}
  const result=(d.querySelector('.pick68')||d.querySelector('#out')).textContent
  assert.match(result,ok);if(bad)assert.doesNotMatch(result,bad)
 }finally{w.close()}
})

for(const mark of ['"','″','”',' inch'])for(const url of [true,false]){
 const q='1'+mark+' CTS poly by 1'+mark+' CTS poly coupler with stiffeners'
 test((url?'Shortcut ':'Typed ')+q,()=>{
  const w=new JSDOM(html,{runScripts:'dangerously',url:'https://fixture.invalid/?v=assembly70%0A'+(url?'&q='+encodeURIComponent(q):'')}).window,d=w.document
  try{
   if(!url){d.querySelector('#q').value=q;d.querySelector('button.primary').click()}
   const result=d.querySelector('#out').textContent
   assert.match(result,/1 × C44-44-NL.*Choose ONE.*DR9 → 2 × INSERT-52.*DR11 → 2 × INSERT-82-200/s)
   assert.doesNotMatch(result,/0\.875|ID match/)
   assert.equal(d.querySelector('#fitReference').hidden,false)
   d.querySelector('#q').value='1 inch CTS poly DR11 coupling with stiffeners'
   d.querySelector('button.primary').click()
   assert.doesNotMatch(d.querySelector('#out').textContent,/INSERT-52|Choose ONE/)
   assert.equal(d.querySelector('#fitReference').hidden,true)
  }finally{w.close()}
 })
}

for(const url of [true,false])test('Ford insert report agrees with bottom Parts List and clears holds '+(url?'URL':'button'),()=>{
 const plain='1" CTS poly by 1" CTS poly coupler with stiffeners';
 const w=new JSDOM(html,{runScripts:'dangerously',url:'https://fixture.invalid/'+(url?'?q='+encodeURIComponent(plain):'')}).window,d=w.document;
 const run=q=>{d.querySelector('#q').value=q;d.querySelector('button.primary').click()};
 const rows=()=>[...d.querySelectorAll('#partsRows tr')].slice(1).map(tr=>[...tr.cells].map(c=>c.textContent));
 try{
  if(!url)run(plain);
  assert.equal(d.querySelector('#partsBox').hidden,false);
  assert.match(d.querySelector('#out').textContent,/Choose ONE.*DR9.*DR11/s);
  assert.deepEqual(rows().map(r=>r.slice(0,2)),[['Ford coupling','1'],['Insert stiffener (choose one option)','2']]);
  assert.match(rows()[1][2],/DR9: INSERT-52.*DR11: INSERT-82-200/);
  for(const [q,want] of [
   [cts,[['Ford coupling','1','C44-44-NL'],['Insert stiffener','2','INSERT-82-200']]],
   ['1 inch CTS poly DR11 stiffener',[['Insert stiffener','1','INSERT-82-200']]],
   [ips,[['Insert stiffener','1','INSERT-71'],['Insert stiffener','1','INSERT-52']]],
   [cts.replace('DR11','DR9'),[['Insert stiffener','1','INSERT-52'],['Insert stiffener','1','INSERT-82-200']]]
  ]){
   run(q);assert.equal(d.querySelector('#partsBox').hidden,false);
   assert.deepEqual(rows(),want);
   for(const [_,n,sku] of want)assert.ok(d.querySelector('#out').textContent.includes(n+' × '+sku));
  }
  run(cts.replace('DR11','')); assert.match(d.querySelector('#out').textContent,/HOLD/);
  assert.equal(d.querySelector('#partsBox').hidden,true);assert.deepEqual(rows(),[]);
 }finally{w.close()}
});

for(const url of [true,false])test('uniform pipe on all three ends of each tee, not custom allocation '+(url?'URL':'button'),()=>{
 const q='2 x 6 inch MJ tees, ductile iron on all three ends, with EBAA restraints, gaskets and bolts';
 const w=new JSDOM(html,{runScripts:'dangerously',url:'https://fixture.invalid/'+(url?'?q='+encodeURIComponent(q):'')}).window,d=w.document;
 const run=s=>{d.querySelector('#q').value=s;d.querySelector('button.primary').click()};
 const rows=()=>[...d.querySelectorAll('#partsRows tr')].slice(1).map(tr=>[...tr.cells].map(c=>c.textContent));
 const confirm=(model)=>{assert.equal(d.querySelector('#partsBox').hidden,false);const b=rows();
  for(const [name,n,re] of [['MJ fitting','2',/MJ tee/],['Standard MJ gaskets','6',/C900/],['T-head bolts and nuts','36',/3\/4 x 3-1\/2/],['Restraint gland candidates','6',new RegExp(model)]])assert.ok(b.some(([part,qty,s])=>part===name&&qty===n&&re.test(s)),JSON.stringify(b));
 };
 try{
  if(!url)run(q);confirm('1106');
  run(q.replace('2 x','two').replace('ductile iron','C900').replace('all three ends','all 3 ends'));confirm('2006PV');
  for(const bad of [q.replace('ductile iron on all three ends','C900 one end and IPS two ends'),q.replace('all three ends','all two ends'),q.replace('ends, with','ends except the branch, with'),q.replace('ductile iron on all three ends','ductile iron on all three ends or C900')]){
   run(bad);assert.equal(d.querySelector('#partsBox').hidden,true);assert.deepEqual(rows(),[]);
  }
 } finally {w.close()}
});
