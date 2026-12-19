const assert = require('node:assert/strict')
const fs = require('node:fs')
const {index} = require('../data/library.json')
const {longVideos, versions} = require('../data/versions.json')
const code = fs.readFileSync('docs/index.html','utf8').split('<script>')[1].split('</script>')[0]
const seconds = s => {
  assert.match(s,/^(?:\d+:)?\d+:[0-5]\d$/)
  return s.split(':').reduce((total, part) => 60*total + Number(part), 0)
}
const norm = s => s.normalize('NFKC').split('#')[0].replace(/【刘辉羽毛球】|^刘辉羽毛球[:：]?|[\s\p{P}\p{S}丨]/gu,'').toLowerCase()
const shortIds = new Set(index.map(x=>x[0]))
const refs = new Set()
for(const [id, v] of Object.entries(versions)){
  assert(shortIds.has(id))
  assert(['exact','core','related'].includes(v.match))
  assert.equal(Boolean(v.primary),v.match!=='related')
  assert(v.primary||v.related)
  if(v.match==='exact')assert.equal(norm(index.find(x=>x[0]===id)[1]),norm(longVideos[v.primary][0]))
  for(const key of [v.primary,v.related].filter(Boolean)){
    assert.match(key,/^[\w-]{11}$/)
    assert(!shortIds.has(key))
    assert(longVideos[key][0].trim())
    assert(seconds(longVideos[key][1])>seconds(v.duration),key)
    refs.add(key)
  }
}
assert.equal(refs.size,Object.keys(longVideos).length)

const elements = {}
const document = {
  getElementById(id){return elements[id]??={}},
  createElement(){return {click(){}}}
}
const localStorage = {getItem(){return null},setItem(){}}
let report
const fakeURL = {createObjectURL(blob){report=blob;return 'blob:test'},revokeObjectURL(){}}
const test = `
show(3)
const rows=Object.values(versions)
for(let [filter,count] of [
  ['全部',850],['同名长版',rows.filter(v=>v.match==='exact').length],
  ['主标题匹配',rows.filter(v=>v.match==='core').length],
  ['有相关长视频',rows.filter(v=>v.related).length],
  ['全部已替换',271],['长视频去重',96]]){
  which=filter
  limit=850
  filterClips(false)
  assert.equal($('results').innerHTML.split('class="video"').length-1,count,filter)
  assert(!$('results').innerHTML.includes('undefined'))
}
for(let [i,[id]] of clips.entries()){
  const v=versions[id], html=catalogLink(i)
  const first=html.match(/href="([^"]+)"/)[1]
  assert.equal(first,v?.primary?watchURL(v.primary):shortURL(i))
  assert(html.includes(shortURL(i)))
  if(v?.related)assert(html.includes(watchURL(v.related)))
  if(forClip.has(i)) {
    const card=videoRef([i,0])
    assert(card.includes(first)&&card.includes(shortURL(i)))
  }
}
which='全部';q='r6_mGTx1RBA';filterClips()
assert($('results').innerHTML.includes('fUPdluGJnEg'))
go(8)
for(let k of ['fUPdluGJnEg','r6_mGTx1RBA','2JnXaOjKd6s'])assert(A.innerHTML.includes(k))
show(3);q='';which='我的收藏';star(131)
assert($('results').innerHTML.includes(watchURL('fUPdluGJnEg')))
assert.deepEqual(db.fav,[131])
exportLog()
`
new Function('document','window','localStorage','assert','URL','setTimeout',code+test)(document,{scrollTo(){}},localStorage,assert,fakeURL,()=>{})
report.text().then(text=>{
  assert(text.split('我的收藏').at(-1).includes('watch?v=fUPdluGJnEg'))
  console.log('Video durations, primary and fallback links, search, plan, favorites and export verified')
})
