const qs=['1" cts poly by 1" cts poly with stiffeners','1 inch CTS poly coupling with stiffeners','1 inch CTS poly by 1 inch CTS poly with stiffeners ID 0.875','1 inch Minneapolis curb stop CTS pack joint both ends','5614 curb box 7 feet','4 inch clay to 4 inch PVC Fernco strong back','regular Fernco 6 inch clay to 4 inch PVC','8 inch MJ 45 degree bend Star Grip restraints DI both sides including bolts and gaskets','8 inch MJ 90s quantity 3 C900 both ends EA restraints with all hardware','8 inch MJ tee C900 all three ends Star Grip restraints bolts and gaskets','1 inch CC Ford Ballcorp 1 inch CTS pack joint','8 inch C900 FC202 saddle 1 inch CC','I have an 8 inch C900 main and need to run a 1 inch copper service to a house everything from saddle through curb stop','1 inch CC saddle to 3/4 inch CC corp stop','1 inch CTS poly by 1 inch CTS poly with stiffeners both ends 0.875 ID']
const {JSDOM,VirtualConsole}=require('jsdom'),fs=require('fs')
const cases=[/C44-44-NL.*INSERT-52/s,/C44-44-NL.*INSERT-52/s,/C44-44-NL.*INSERT-52/s,/B44-444M-NL/,/5614A/,/1002-44RC/,/1002-64/,/MJ ends: 2/,/MJ ends: 6/,/MJ ends: 3/,/FB1000-4-NL/,/FC202-905-CC4/,/FC202-905-CC4.*FB1000-4-NL.*B44-444M-NL/s,/BBAA-43-NL/,/C44-44-NL.*INSERT-52/s]
for(const file of process.argv.slice(2)){
 const src=fs.readFileSync(file,'utf8'),v=new VirtualConsole();let errors=0;v.on('jsdomError',()=>errors++)
 const w=new JSDOM(src,{runScripts:'dangerously',url:'https://fixture.invalid/',virtualConsole:v}).window,d=w.document
 const results=qs.map((q,i)=>{
 const before=errors;d.querySelector('#q').value=q;d.querySelector('#q').dispatchEvent(new w.Event('input',{bubbles:true}));d.querySelector('button').click()
 const o=d.querySelector('#out');return errors>before?'!':cases[i].test(o.textContent+(d.querySelector('#fitReference')?.textContent||''))?'+':o.querySelector('button,select,input')?'?':'-'
 })
 console.log(file,results.join(''),results.filter(x=>x==='+').length);w.close()
}
