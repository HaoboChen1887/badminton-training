const fs=require('fs'),assert=require('assert')
const code=fs.readFileSync('docs/index.html','utf8').split('<script>')[1].split('</script>')[0]
const d={}, document={getElementById(id){return d[id]??={querySelectorAll(){return[]},getBoundingClientRect(){return {top:0}},querySelector(){return {after(){}}}}},createElement(){return {}}},window={scrollTo(){}},localStorage={getItem(){return null},setItem(){}}
let test=`
let urls=new Set(),count=0
for(let t of topics){
jump(t.id);let h=$('article').innerHTML;assert(h.includes(t.title),t.title);assert(!h.includes('undefined'))
assert.equal(h.split('class="watchTip"').length-1,t.vids.length)
for(let [k] of t.vids){assert(h.includes(look[k]),k)}
for(let u of h.matchAll(/class="videoRef" href="([^"]+)"/g)){urls.add(u[1]);count++}
scoreT(1);scoreT(0);scoreT(-1);assert.equal(recordSkill().log.length,1)
}
assert.equal(count,306);assert.equal(urls.size,148)
console.log('unique',urls.size,'Bili', [...urls].filter(u=>u.includes('bilibili')).length,'YouTube',[...urls].filter(u=>u.includes('youtube')).length)
for(let i=0;i<24;i++)go(i);show(1);show(2);show(3);limit=850;filterClips(false)
console.log('checks passed',$('total').textContent)
`
try {new Function('document','window','localStorage','assert',code+test)(document,window,localStorage,assert)}catch(err){console.error(err.stack);process.exitCode=1}
