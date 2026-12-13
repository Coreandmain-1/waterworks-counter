// Node 24: npm install --no-save jsdom@31.3.0 && node verify.cjs
const assert=require('node:assert/strict')
const {JSDOM,VirtualConsole}=require('jsdom'),fs=require('fs'),src=fs.readFileSync('index.html','utf8')
const cases=[
 "8 inch MG fitting for C 900 both sides with all bolts and gaskets",
 "8 inch MJ fitting for C 900 both sides with all bolts and gaskets",
 "8 inch MJ 90 bend with restraints C900 both sides",
 "2 8 inch MJ 90 elbows C900",
 "8 inch MJ 90 elbows quantity 2 C900",
 "8 inch MJ tee C900",
 "8 x 8 x 6 inch MJ tee C900",
 "8 inch MJ cross C900",
 "8 inch MJ tee one end C900 two ends IPS",
 "8 inch MJ valve C900",
 "8 inch MJ gate valve and 8 inch MJ tee C900",
 "8 inch MJ 90 bend C900 no restraints",
 "eight inch MJ ninety bend C900",
 "1 inch CC corporation stop CTS",
 "1 inch CC corporation stop CTS Quick Joint",
 "12 inch CC corporation stop CTS",
 "1 inch curb stop CTS both ends",
 "1 inch curb stop CTS to FIP",
 "1 inch curb stop FIP",
 "1 inch CTS to 3/4 inch CTS coupling",
 "1 inch CTS to PVC coupling",
 "1 inch CTS to PVC to PEP coupling",
 "8 inch C900 saddle 1 inch CC",
 "8 inch C900 saddle 1 inch IP",
 "8 inch C900 saddle 1 inch CC and 1 inch CTS corp stop",
 "8 inch C900 saddle 1 inch IP and 1 inch CTS corp stop",
 "Fernco 4 inch clay to 4 inch PVC",
 "Fernco 4 inch PVC to clay",
 "Fernco 4 inch clay to 4 inch clay",
 "Fernco 4 inch clay to 4 inch PVC both ends",
 "Fernco 6 inch clay to 4 inch PVC",
 "Fernco 4 inch clay to 6 inch PVC",
 "Fernco 4 inch",
 "Fernco 4 inch PVC to 4 inch PVC",
 "Fernco four inch clay to four inch PVC",
 "Fernco 4 inch clay to 4 inch PVC shielded",
 "8 inch HARCO repair coupling C900",
 "8 inch HARCO repair coupling IPS C900",
 "Inserta tee 12 inch main 4 inch lateral PVC SDR35",
 "8 inch EBAA restraint C900",
 "1 inch CTS coupling",
 "unknown",
 "Fernco 4 inch PVC to 4 inch clay",
 "Fernco 4 inch PVC to clay 4 inch",
 "Fernco clay to clay 4 inch",
 "1 inch CC corp stop CTS pack joint",
 "1 inch CC corp stop CTS ultra tite",
 "8 inch MJ tee with 2 ends C900 and 2 ends IPS",
 "8 inch MJ 90 C900 and 6 inch MJ 45 C900",
 "8 inch MJ tee C900 and IPS",
 "8 inch MJ 90 C900 with gaskets",
 "8 inch MJ 90 C900 without restraints",
 "8 inch MJ 90 C900",
 "8 inch MJ 90° bend with restraints C900 both sides",
 "1 inch corp stop",
 "1 inch curb stop CC",
 "8 inch HARCO repair coupling",
 "Inserta tee 12 inch main 4 inch lateral",
 "8 inch MJ bend",
 "1 inch CC corp stop CTS and 1 inch curb stop CTS both ends",
 "I need a fernco for 4\" clay to 4\" pvc",
 "I need an 8 inch MJ 90° bend with restraints connect connecting to C900 on both sides",
 "1 inch Ford CC CTS corp stop",
 "2 inch CC corporation stop CTS",
 "1/2 inch CC corp stop CTS",
 "1 1/2 inch CC corp stop CTS",
 "2 inch MJ tee C900",
 "8 inch MJ 90 C900 3 bolts"
]
const errs=[],data=[],vc=new VirtualConsole().on('jsdomError',e=>errs.push(e.message)).on('error',e=>errs.push(String(e)))
let w
function run(q,fresh){
 if(fresh){w?.close();w=new JSDOM(src,{runScripts:'dangerously',url:'https://fixture.invalid/?v=assembly51%0A&q='+encodeURIComponent(q),virtualConsole:vc}).window}
 else{w.document.querySelector('#q').value=q;w.document.querySelector('.primary').click()}
 const txt=w.document.querySelector('#out').innerHTML.replace(/<br>/g,'\n').replace(/<[^>]*>/g,'').replaceAll('&amp;','&')
 const table=w.document.querySelector('#partsBox').hidden?'':[...w.document.querySelectorAll('tr')].map(t=>[...t.cells].map(c=>c.textContent).join(' | ')).join('\n')
 data.push([q,txt,table,errs.splice(0)])
}
cases.forEach(q=>run(q,true))
for(const n of [3,42,14,27,19])run(cases[n-1],false)
assert.equal(data.length,73)
for(const [q,text,table,errors] of data){
 assert.deepEqual(errors,[],q)
 assert.ok(text&&!/unable to read|undefined|NaN|enter or speak a request/i.test(text+table),q)
}
function check(ids,pattern,table=false){
 for(const n of ids){const row=data[n-1];assert.match(row[table?2:1],pattern,'#'+n+' '+row[0]+' '+row[1])}
}
check([1],/mean MJ/)
check([2],/Which MJ fitting/)
check([3,13,51,53,54,62,69],/MJ ends: 2/)
check([4,5],/MJ ends: 4/)
check([4,5],/nuts \| 24 \|/,true)
check([6,9],/MJ ends: 3/)
check([7,8,10,11,15,16,18,19,20,22,26,28,33,38,45,47,48,49,55,56,57,58,59,60,67,68,70,71,73],/^$/,true)
check([12,52],/Excluded by request/)
check([14,46,63,71],/^F1000-4-NL/)
check([15,47],/No Pack Joint/)
check([16],/Unsupported Ford size: 12/)
check([17],/^B44-444-NL/)
check([18],/Threaded/)
check([20],/Multiple sizes/)
check([21],/^C47-44-NL/)
check([23,25],/FC101-905-CC4/)
check([24],/FC101-905-IP4/)
check([27,30,35,43,44,61,72],/1002-44\b/,true)
check([29],/1001-44/,true)
check([31],/1002-64/,true)
check([32],/1002-46/,true)
check([34],/1056-44/,true)
check([36],/1002-44RC/,true)
check([37],/18NP-0908/)
check([39],/CANDIDATE/)
check([40],/STANDALONE/)
check([41],/^C44-44-NL/)
check([42,70],/product type/)
check([50],/UNDETERMINED/)
check([64],/FB1000-7-NL/)
check([65],/^F1000-1-NL/)
check([66],/^FB1000-6-NL/)
run(cases[0],true)
const doc=w.document
doc.querySelector('#out button').click()
doc.querySelector('#out button').click()
assert.match(doc.querySelector('#out').textContent,/MJ ends: 2/)
doc.querySelector('#q').dispatchEvent(new w.Event('input'))
assert.ok(doc.querySelector('#partsBox').hidden)
assert.equal(doc.querySelector('#partsRows').textContent,'')
for(const [q,pattern] of [
 ['two eight inch MJ ninety elbows C900',/MJ ends: 4/],
 ['8 inch MJ tees qty 2 C900',/MJ ends: 6/],
 ['Fernco 4 inch PVC to 6 inch clay',/1002-64/],
 ['8 inch MJ 90 bend qty 0',/quantities/],
 ['8 inch MJ 90 qty 1.5',/whole fitting/],
 ['8 inch MJ 90 qty 3',/MJ ends: 6/],
 ['8 inch MJ 90 without restraints',/Excluded by request/]
]){run(q,true);assert.match(data.at(-1)[1],pattern,q)}
console.log('73 original lookups, confirmation and clearing checks, and 7 additional cases passed.')
