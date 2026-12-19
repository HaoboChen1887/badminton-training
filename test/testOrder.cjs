const fs=require('fs'),assert=require('assert')
const code=fs.readFileSync('docs/index.html','utf8').split('<script>')[1].split('</script>')[0]
const d={},document={getElementById(id){return d[id]??={}},createElement(){return {click(){}}}},window={scrollTo(){}}
let storage=null
const localStorage={getItem(){return storage},setItem(k,v){storage=v}}
function run(test){new Function('document','window','localStorage','assert',code+test)(document,window,localStorage,assert)}
run(`
assert.equal(A.innerHTML.split('在家练这组').length,13)
assert(!A.innerHTML.includes('undefined'))
for(let i=0;i<24;i++){go(i);rec().note=pairAt(i).shot+' '+phase(i);add(i%4)}
go(2);switchWeeks(true)
assert.equal(db.p,14)
assert.equal(pairAt(14).shot,'接发推腰')
assert.equal(A.innerHTML.split('在家练这组').length,13)
assert(!A.innerHTML.includes('undefined'))
for(let i=0;i<24;i++){
assert.equal(db.rec[i].note,pairAt(i).shot+' '+phase(i))
assert(homeBlock(pairAt(i)).includes(atHome[pairAt(i).s][0]))
}
console.log(weeks.map(x=>x.shot).join(' / '))
`)
run(`
assert.equal(weeks[1].s,'s20')
assert.equal(db.p,14)
switchWeeks(false)
assert.equal(db.p,2)
for(let i=0;i<24;i++){assert.equal(db.rec[i].note,pairAt(i).shot+' '+phase(i));assert.equal(db.rec[i].log[0],i%4)}
switchWeeks(true)
for(let n of [2,5,7]){
db.rec[0].log=Array(5).fill(3).map((a,k)=>k<n?3:1)
db.rec[1].log=Array(5).fill(3).map((a,k)=>k+5<n?3:1)
console.log(reviewWeek(0))
}
show(2);assert(A.innerHTML.includes('第 8 周　接发推腰'))
show(3);which='本计划示范';filterClips()
console.log('Home practice cards, order, records, problem links and video filters OK')
`)
