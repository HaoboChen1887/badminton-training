const fs=require('fs'),assert=require('assert')
const code=fs.readFileSync('docs/index.html','utf8').split('<script>')[1].split('</script>')[0]
const d={},document={getElementById(id){return d[id]??={}},createElement(){return {click(){}}}},window={scrollTo(){}}
let storage=JSON.stringify({p:19,rec:{3:{k:3,n:5,status:'已完成',note:'old-note'}},fav:[10],skills:{s5:{log:[1],history:[]}}})
const localStorage={getItem(){return storage},setItem(k,v){storage=v}}
const test=`
assert.equal(mode,1);assert(A.innerHTML.includes('old-note'))
assert.equal(db.p,0);assert.equal(db.fav[0],10);assert.equal(db.skills.s5.log[0],1)
go(0)
for(let j=0;j<12;j++){
let w=weeks[j]
for(let a=0;a<2;a++){
let i=2*j+a
assert.equal(db.p,i);assert(A.innerHTML.includes(pairTitle(w)));assert(A.innerHTML.includes(a?w.second:w.first))
assert.equal(A.innerHTML.split('class="videoRef"').length,5)
assert(!A.innerHTML.includes('undefined'))
for(let [k] of pairRefs(w))assert(A.innerHTML.includes(vURL(k)))
if(a)assert(A.innerHTML.includes('手法 3/5 · 步法 3/5 · 同时做到 2/5'))
add(1);undo();assert.equal(rec().log.length,0);add(2);retry();assert.equal(rec().prev.length,1)
for(let m of [3,2,1,0,3,3])add(m)
assert.deepEqual(sumLog(rec().log),[3,3,2]);assert.equal(rec().log.length,5)
finish()
}
assert.deepEqual(sumLog(weekLog(j)),[6,6,4])
}
assert.equal(mode,1);assert(A.innerHTML.includes('手法 6/10 · 步法 6/10 · 同时做到 4/10'));assert(A.innerHTML.includes('old-note'))
assert($('progress').innerHTML.includes('24 / 24'));exportLog()
console.log('12 pairs | 24 sessions | 24 linked demos | scoring | legacy records | export OK')
`
try {new Function('document','window','localStorage','assert',code+test)(document,window,localStorage,assert)
new Function('document','window','localStorage','assert',code+";assert.equal(db.p,23);assert(tick(23));assert.equal(db.earlier.rec[3].note,'old-note');console.log('reload OK')")(document,window,localStorage,assert)
}catch(err){console.error(err.stack);process.exitCode=1}

