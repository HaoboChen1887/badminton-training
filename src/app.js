
const {index:clips,lessons:L,tags}=/* library */;
const $=id=>document.getElementById(id),A=$('app'), esc=t=>String(t??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x])),key='club-shuttles-cn-v1'
let db={p:0,rec:{},fav:[]},mode=0,limit=25,q='',tag='',which='全部',storage=true
try{db=JSON.parse(localStorage.getItem(key))||db}catch{storage=false}
const labels=['本次球局','12 周计划','按问题找片','中文片库']
const {longVideos,versions,listings,durations}=/* versions */
const version=i=>versions[clips[i][0]]
const shortURL=i=>'https://www.youtube.com/shorts/'+clips[i][0]
const watchURL=id=>'https://www.youtube.com/watch?v='+id
const url=i=>version(i)?.primary?watchURL(version(i).primary):shortURL(i)
const upgrades=Object.values(versions).filter(v=>v.primary)
const uniqueLong=new Set(upgrades.map(v=>v.primary)).size
const longTitle=id=>longVideos[id][0].split('#')[0].replace(/【刘辉羽毛球】|^刘辉羽毛球[：: ]*/g,'').trim()
const longLabel=v=>v.match==='exact'?'同名长版':'主标题匹配'
function alternates(i){
 const v=version(i)
 if(!v)return ''
 const old=v.primary?'<a href="'+shortURL(i)+'" title="'+esc(clips[i][1])+'" target="_blank" rel="noopener">原 Short '+v.duration+' ↗</a>':''
 const extra=v.related?'<a href="'+watchURL(v.related)+'" title="'+esc(longTitle(v.related))+'" target="_blank" rel="noopener">相关长视频 '+longVideos[v.related][1]+' ↗</a>':''
 return '<div class="alternates">'+old+extra+'</div>'
}
function catalogLink(i){
 const v=version(i),main=v?.primary,t=esc(clips[i][1])
 const name=main?esc(longTitle(main)):t
 const label=main?'<span class="duration">'+longLabel(v)+' · '+longVideos[main][1]+'</span> ':''
 const original=main&&name!==t?'<div class="small">原短片　'+t+'</div>':''
 return '<a target="_blank" rel="noopener" href="'+url(i)+'">'+label+name+' ↗</a>'+original+alternates(i)
}
function videoKeywords(i){
 const v=version(i)
 return v?[v.primary,v.related].filter(Boolean).map(id=>id+' '+longVideos[id][0]).join(' '):''
}
const shortName=i=>({695:'握拍的松紧与稳定',704:'保护身位与斜线选择',718:'中路做球的条件',359:'动作怎样用进实战',321:'后场打点',187:'反手发小球',164:'反手挑球技巧'}[i]||clips[i][1].split(' ')[0]);const link=(i,t=shortName(i))=>'<a class="link" target="_blank" rel="noopener" href="'+url(i)+'"><span>↗</span>▷　'+esc(t)+'</a>'
const pos=i=>'第 '+(1+Math.floor(i/2))+' 周 · 第'+(i%2?'二':'一')+'次'
const tick=i=>db.rec[i]?.status==='已完成'
const numeric=x=>String(x).padStart(2,'0')
function status(){let n=L.filter((_,i)=>tick(i)).length;$('progress').innerHTML='<div class="small ct">已完成 '+n+' / 24</div><div class="track"><i style="width:'+n/24*100+'%"></i></div>';$('saveStatus').textContent=storage?'进度和收藏仅保存在当前浏览器。更换设备或移动文件前，可在「12 周计划」导出记录。':'当前浏览器未开放本地存储。关闭页面前请到「12 周计划」导出记录。'}
function save(){try{localStorage.setItem(key,JSON.stringify(db));storage=true}catch{storage=false}status()}
function go(i){if(i<0||i>=L.length)return;db.p=+i;save();show(0)}
const court='<svg viewBox="0 0 310 214" aria-hidden="true"><g transform="translate(82,-75) rotate(21 105 180)" fill="none" stroke="#619183" stroke-width="1.5"><path d="M0 0H185V400H0ZM15 0V400M170 0V400M0 28H185M0 367H185M0 140H185M0 260H185M92 0V140M92 260V400"/><path d="M0 200H185" stroke="#efefe5" stroke-width="3"/><path d="M29 296Q170 226 144 95" stroke="#d5f879" stroke-width="2.5" stroke-dasharray="6 6"/><circle cx="144" cy="95" r="6" fill="#d5f879"/><circle cx="144" cy="95" r="14" stroke="#d5f879"/></g></svg>'
function library(){A.innerHTML='<h2>刘辉羽毛球 · 中文片库</h2><p class="intro">850 条短片中，'+upgrades.length+' 条优先打开同频道的更长版本，原片仍可回看。按用途选择「长视频去重」可浏览 '+uniqueLong+' 条不同的长版。</p><div id="libRoot"></div><div class="filter"><input type="search" id="q" value="'+esc(q)+'" aria-label="搜索中文片名" placeholder="搜中文片名，如 接发、抽挡、挑球" oninput="q=this.value;filterClips()"><select aria-label="按主题筛选" onchange="tag=this.value;filterClips()"><option value="">全部主题</option>'+tags.map(t=>'<option '+(t===tag?'selected':'')+'>'+t+'</option>').join('')+'</select><select aria-label="按用途筛选" onchange="which=this.value;filterClips()">'+['全部','长视频去重','全部已替换','同名长版','主标题匹配','有相关长视频','本计划示范','已抽看片段','我的收藏'].map(t=>'<option '+(t===which?'selected':'')+'>'+t+'</option>').join('')+'</select></div><div class="spread"><span id="total" class="small"></span><button onclick="libSection=-1;q=tag=\'\';which=\'全部\';limit=25;library()">清除筛选</button></div><div id="results" class="list"></div><details class="space"><summary>片源与练习说明</summary><p>本片库保留 850 个原始 Short 编号。对照 <a href="https://www.youtube.com/@liuhuiyumaoqiu/videos" target="_blank" rel="noopener">刘辉频道常规视频</a> 的 '+listings+' 条目录，取得 '+durations+' 条短片的时长。其余未改。</p><p>「同名长版」忽略频道前后缀、话题标签和标点。「主标题匹配」也允许省略开场语、序号或宣传文案，并按具体动作与语境核对。两类都要求常规视频时长更长。相同标题或更长时长无法证明素材完全相同。仅主题相近的列为「相关长视频」，保留原入口。去重模式按长视频编号只显示首条匹配记录，收藏仍对应原短片。</p><p>32 条原 Short 抽看过画面、原片字幕或动作，相关观察和时间提示仅适用于原 Short。长视频按公开片名与时长选配，未逐条看完。其余按题名索引。训练顺序、场上提示和五球自测为本手册设计，不代表刘辉本人开出的训练处方。</p><p>发球和双打站位也参考了 <a href="https://www.badminton.org.au/wp-content/uploads/2022/11/1.-BWF-ST-Teachers-Manual_Inclusivity_ENGLISH.pdf#page=56" target="_blank" rel="noopener">世界羽联《羽毛球校园课程》</a>。片名可离线查阅，视频播放需要联网，YouTube 播放语言取决于你的设置。</p></details>';libTabs();filterClips(false)}
function filterClips(reset=true){if(reset)limit=25;let list=[],used=new Set();clips.forEach(([id,t,k,seen],i)=>{if(libSection!==-1&&clips[i][4]!==libSection)return;if(tag&&tag!==k)return;if(which==='已抽看片段'&&!seen||which==='我的收藏'&&!db.fav.includes(i)||which==='本计划示范'&&!mainIndex.has(i))return;const v=version(i)
if((which==='全部已替换'||which==='长视频去重')&&!v?.primary)return
if(which==='同名长版'&&v?.match!=='exact'||which==='主标题匹配'&&v?.match!=='core'||which==='有相关长视频'&&!v?.related)return
if(!q.trim().split(/\s+/).every(s=>(t+k+id+seen+' '+videoKeywords(i)).toLowerCase().includes(s.toLowerCase())))return;if(which==='长视频去重'){if(used.has(v.primary))return;used.add(v.primary)}list.push(i)});$('total').textContent='共 '+list.length+' 条　·　☆ 可收藏';$('results').innerHTML=list.slice(0,limit).map(i=>{let [id,t,k,seen]=clips[i],j=mainIndex.get(i)??-1,fav=db.fav.includes(i);return '<div class="video"><div><div class="small">#'+String(i+1).padStart(3,'0')+'　'+catalog[clips[i][4]]+' · '+k+(seen?'　<span class="tag good">原 Short 已抽看</span>':'')+'</div>'+catalogLink(i)+(seen?'<p class="note">原 Short 观察　'+esc(seen)+'</p>':'')+(j>=0?'<button class="tag" onclick="go('+j+')">'+pos(j)+' · 看练法 →</button>':'')+linkedSkills(i)+'</div><button class="star" aria-label="'+(fav?'取消收藏':'收藏')+'" aria-pressed="'+fav+'" onclick="star('+i+')">'+(fav?'★':'☆')+'</button></div>'}).join('')+(limit<list.length?'<button class="wide" onclick="limit+=25;filterClips(false)">再看 25 条</button>':'')+(!list.length?'<p class="pill">暂无匹配。试试清除筛选，或换一个更短的关键词。</p>':'')}
function star(i){db.fav=db.fav.includes(i)?db.fav.filter(x=>x!==i):[...db.fav,i];save();filterClips(false)}
const {topics,extras,chains,weeks,catalog,look}=/* training */
db.skills??={};db.recent??={};db.pin??=''
const findT=id=>topics.find(x=>x.id===id)
const groupOrder={4:['后场高远','后场杀球','吊球与切击','中场抽推','接杀与挡网','网前控制','挑球与弹挑','发球与接发','基础手法'],5:['启动与配速','前场两角','中场与接杀','后场两角','连贯与回动'],6:['发接发','双打进攻','防守反击','控场与观察']}
const facets={4:['正手','反手','头顶正手'],5:['抢快','常速','慢球','被动'],6:['双打','单打','混双']}
const typeName=m=>catalog[m-4]
let libSection=-1,band='',facet='',needle='',selection='',last=[]
const option=(v,t,s)=>'<option value="'+esc(v)+'" '+(s===v?'selected':'')+'>'+esc(t)+'</option>'
const menu=(i,t)=>'<button aria-selected="'+(mode===i)+'" onclick="show('+i+')">'+t+'</button>'
function show(m=mode,chosen=''){
mode=m
$('nav').innerHTML='<div class="major">'+catalog.slice(0,3).map((s,i)=>menu(4+i,s)).join('')+'</div><div class="minor">'+labels.map((s,i)=>menu(i,s)).join('')+'</div>'
if(m<4){[today,plan,fix,library][m]()}
else{band='';facet='';needle='';selection=chosen||db.recent[m]||({4:'s0',5:'f0',6:'t0'})[m];explorer()}
window.scrollTo(0,0);status()
}
/* WEEKLY */const forClip=new Map()
for(let t of topics)for(let [k] of t.vids)if(typeof k==='number'){if(!forClip.has(k))forClip.set(k,[]);forClip.get(k).push(t.id)}
function linkedSkills(i){let a=forClip.get(i);if(!a)return '';return '<details class="byClip"><summary>对应 '+a.length+' 个专项 · '+esc(look[i])+'</summary>'+connect(a)+'</details>'}
function libTabs(){$('libRoot').innerHTML='<div class="tabs">'+['全部',...catalog].map((t,i)=>'<button onclick="libSection='+(i-1)+';tag=\'\';library()" class="'+(libSection===i-1?'active':'')+'">'+t+' '+clips.filter(c=>!i||c[4]===i-1).length+'</button>').join('')+'</div>'}
function jump(id){let t=findT(id);if(!t)return;db.recent[t.m]=id;save();show(t.m,id)}
const gotoLink=id=>{let t=findT(id);return '<button class="jump" data-topic="'+id+'" onclick="jump(this.dataset.topic)"><small>'+typeName(t.m)+'</small> '+esc(t.title)+' ↗</button>'}
const connect=ids=>'<div class="row">'+ids.map(gotoLink).join('')+'</div>'
const focusLink=()=>db.pin?'<div class="pin">自选专项　'+gotoLink(db.pin)+'</div>':''
function help(){
let docs=mode===4?'<p>右手持拍，面向球网。左手持拍者镜像理解。左后场可以用头顶正手或转身反手。「吊」从后场落向网前，「放」是在网前处理短球。滑板和包切是手法，直线和斜线是线路。</p><p>收搓和展搓按击球者视角描述。搓中场可指网前中路，也可能指搓推到半场，这里分两项。</p>':mode===5?'<p>按右手持拍描述，左手持拍时对调左右。以你能否及时碰到球判断快慢。距离近用小步，距离长再加入交叉跑，步数随身高和站位调整。</p>':'<p>双打以临时搭档为主。先看双方站位、触球高度和下一拍空间，再决定球路。单打和混双可用上方筛选查看。</p>'
return '<details class="guide"><summary>动作方向、视频标注与参考资料</summary>'+docs+'<p>每个专项至少有一个刘辉频道的链接。「相关」表示只对应其中一环，其他视频按所示主题选配。片库保留 850 条 Shorts，其中 32 条抽看过中文片段。同名或主标题匹配且时长更长时，优先打开常规视频，点「原 Short」可回看。长版按中文标题与时长匹配，未逐段核对。补充教学来自另行查到的中文视频，按标题选配，不计入原片库。</p><p>动作拆解、纠错和五球自测由本手册整理，部分是结合场景设计的练法。片名可点击，原片在 YouTube 或哔哩哔哩打开。每条下方的问题供观摩时对照，并非逐字转述。</p><p>术语参考　<a target="_blank" rel="noopener" href="https://www.jiemian.com/article/1378519.html">收搓与展搓</a>　<a target="_blank" rel="noopener" href="https://www.yuqiudi.com/news/940.htm">滑板与包切</a>　<a target="_blank" rel="noopener" href="https://www.badmintonbible.com/shots/grips/basics/bevel">反手斜棱握法</a>　<a target="_blank" rel="noopener" href="https://www.badmintonbible.com/footwork/rearcourt/round-the-head/technique-details">头顶区移动</a>　<a target="_blank" rel="noopener" href="https://www.badminton.org.au/wp-content/uploads/2022/11/1.-BWF-ST-Teachers-Manual_Inclusivity_ENGLISH.pdf">世界羽联教学手册</a></p></details>'}
function explorer(){
let count=topics.filter(t=>t.m===mode).length
A.innerHTML='<section class="scope"><div class="spread"><h2>'+typeName(mode)+' <span class="sub">'+count+' 项</span></h2><div id="pinSlot">'+focusLink()+'</div></div><div class="selectors"><select id="bands" aria-label="专项类别" onchange="band=this.value;refresh()">'+option('','全部类别','')+groupOrder[mode].map(g=>option(g,g+' · '+topics.filter(t=>t.g===g).length,band)).join('')+'</select><select aria-label="适用条件" id="facets" onchange="facet=this.value;refresh()">'+option('',({4:'正手与反手',5:'全部节奏',6:'全部项目'})[mode],'')+facets[mode].map(f=>option(f,f,facet)).join('')+'</select><input id="skillSearch" type="search" aria-label="搜索专项" placeholder="'+({4:'搜手法，如接杀、收搓、吊球',5:'搜步法，如启动、接杀、回动',6:'搜战术，如第三拍、轮转、变线'})[mode]+'" oninput="needle=this.value.trim();refresh()"><button onclick="show(mode)">重置</button></div></section><div class="desk"><aside><div class="spread booktop"><b id="counter"></b><span class="small">右侧数字为视频数</span></div><div id="choices"></div><select aria-label="选择专项" id="chooseMobile" onchange="pickT(this.value)"></select></aside><article id="article"></article></div>'+help()
refresh()
}
const normalize=s=>s.replace(/滑拍/g,'滑板').replace(/对角/g,'斜线').replace(/快杀/g,'快速杀球').replace(/搓中路/g,'搓中场').replace(/步伐/g,'步法').replace(/回位/g,'回动').replace(/接杀球/g,'接杀').replace(/反手区/g,'反手').replace(/正手区/g,'正手')
function refresh(){
let fits=t=>!facet||(facet==='头顶正手'&&t.h.includes('头顶'))||t.h.includes(facet)||(mode===4&&t.h==='正反手'&&facet!=='头顶正手')||(mode===6&&(t.h==='通用'||facet==='混双'&&t.h==='双打'))
let q0=normalize(needle),matches=t=>{let hand=t.h==='正反手'?'正手反手':t.h==='正手／头顶'?'正手 头顶正手':t.h;let basic=normalize(t.title+' '+t.g+' '+hand+' '+(t.m===5?'步法':'')+(t.m===6?'策略战术':''));return q0.split(/\s+/).every(k=>{let a=k.match(/^(正手|反手|头顶)(.*)$/);return basic.includes(k)||(a&&basic.includes(a[1])&&basic.includes(a[2]))})}
let base=topics.filter(t=>t.m===mode&&(!band||t.g===band)&&fits(t)),list=base.filter(matches)
if(!list.length&&needle)list=base.filter(t=>normalize([t.w,t.p1,t.p2,t.p3,t.fix,t.test].join(' ')).includes(q0))
last=groupOrder[mode].flatMap(g=>list.filter(t=>t.g===g))
if(!last.some(t=>t.id===selection))selection=last[0]?.id||''
$('counter').textContent=last.length+' 项'+(mode===5?'步法':mode===4?'技术':'战术')
let mobile='',desktop=''
groupOrder[mode].forEach(g=>{let items=last.filter(t=>t.g===g);if(!items.length)return
mobile+='<optgroup label="'+g+'">'+items.map(t=>option(t.id,t.title+' · '+t.h,selection)).join('')+'</optgroup>'
desktop+='<div class="shelf">'+g+'</div>'+items.map(t=>'<button data-topic="'+t.id+'" aria-pressed="'+(t.id===selection)+'" onclick="pickT(this.dataset.topic)"><span>'+esc(t.title)+'</span><small>'+t.vids.length+'</small></button>').join('')})
$('choices').innerHTML=desktop;$('chooseMobile').innerHTML=mobile||'<option>无匹配专项</option>'
if(!selection){$('article').innerHTML='<section class="card">当前筛选没有匹配项目。<button onclick="show(mode)">清除筛选</button></section>';return}
pickT(selection,false)
}
function pickT(id,remember=true){
selection=id
if(remember){db.recent[mode]=id;save()}
$('chooseMobile').value=id
for(let n of $('choices').querySelectorAll('button')){n.setAttribute('aria-pressed',n.dataset.topic===id);if(n.dataset.topic===id){let c=$('choices');if(n.offsetTop<c.scrollTop||n.offsetTop+n.offsetHeight>c.scrollTop+c.clientHeight)c.scrollTop=Math.max(0,n.offsetTop-c.clientHeight/3)}}
let t=findT(id),idx=last.findIndex(z=>z.id===id),captions=mode===4?['准备与取位','触球与发力','收拍与衔接']:mode===5?['启动与方向','移动与制动','回动与衔接']:['先看什么','这一拍怎么选','下一拍谁来接']
let connections=chains.filter(x=>x.includes(id)),others=[...new Set(connections.flat().filter(k=>k!==id))]
let left=others.filter(k=>findT(k).m!==mode).slice(0,6)
let points=[t.p1,t.p2,t.p3]
$('article').innerHTML='<div class="skillTop"><div class="spread"><span class="eyebrow">'+t.g+'　/　'+t.h+'</span><div class="pager"><button aria-label="上一项" '+(idx?'':'disabled')+' onclick="stepT(-1)">‹</button><span>'+(idx+1)+' / '+last.length+'</span><button aria-label="下一项" '+(idx===last.length-1?'disabled':'')+' onclick="stepT(1)">›</button></div></div><h1>'+esc(t.title)+'</h1><p>'+esc(t.w)+'</p></div><section class="skillBody"><div class="clipsHeading"><b>看示范 · '+t.vids.length+' 条</b><small>点片名看原片 ↗</small></div><div class="skillVideos">'+t.vids.map(videoRef).join('')+'</div><div class="breakdown">'+points.map((txt,j)=>'<div class="line"><span class="num">'+(j+1)+'</span><div><b>'+captions[j]+'</b>'+txt+'</div></div>').join('')+'</div><div class="correction"><b>容易出错的地方</b><br>'+t.fix+'</div><div class="practice"><div class="spread"><b>球局自测</b><button id="pinButton" onclick="pinSkill()"></button></div><p>'+t.test+'</p><div id="spot"></div></div><div class="related"><b>同一回合，换个角度看</b>'+connect(left)+'</div></section>'
skillScore()
if(remember && $('article').getBoundingClientRect().top<0)window.scrollTo(0,0)
}
function stepT(delta){let i=last.findIndex(t=>t.id===selection);if(last[i+delta])pickT(last[i+delta].id)}
function videoRef([k,part]){
let own=typeof k==='number',v=own?clips[k]:extras[k],bili=!own&&v[0].length===12,href=own?url(k):bili?'https://www.bilibili.com/video/'+v[0]+'/':'https://www.youtube.com/watch?v='+v[0],src=own?'刘辉':bili?'B站补充':'YT补充', title=v[1].replace(/^刘辉羽毛球[：: ]*/,'').replace(/^羽毛球教学-/,'').trim()
const variant=own?version(k):null,main=variant?.primary
if(main)title=longTitle(main)
const badge=main?'<span class="duration">'+longLabel(variant)+' · '+longVideos[main][1]+'</span> ':''
return '<a class="videoRef" href="'+href+'" target="_blank" rel="noopener" title="'+esc(main?longVideos[main][0]:v[1])+'"><span class="vtag '+(own?'':'ext')+'">'+src+(part?' · 相关':'')+'</span><span>'+badge+esc(title.slice(0,26))+(title.length>26?'…':'')+'<span class="watchTip">'+esc(look[k])+'</span></span><small>'+(main?'看长版':own?(variant?.duration||'Short'):'按片名')+' ↗</small></a>'+(own?alternates(k):'')
}
function pinSkill(){db.pin=db.pin===selection?'':selection;save();$('pinSlot').innerHTML=focusLink();skillScore()}
function recordSkill(){return db.skills[selection]??={log:[],history:[],note:''}}
function skillScore(){
let r=db.skills[selection]||{log:[],history:[],note:''},n=r.log.length,k=r.log.reduce((a,b)=>a+b,0)
$('pinButton').textContent=db.pin===selection?'取消自选专项':'标为自选专项'
$('spot').innerHTML='<p class="note">只数自然出现的 5 次机会，可跨局累计。等场时观察第 2 步。</p><div class="spread"><strong>做到 '+k+' / 遇到 '+n+'</strong><div class="dots">'+Array.from({length:5},(_,i)=>'<i class="'+(i<n?r.log[i]?'hit':'miss':'')+'">'+(i<n?r.log[i]?'✓':'×':'·')+'</i>').join('')+'</div></div><div class="actions"><button class="primary" onclick="scoreT(1)" '+(n===5?'disabled':'')+'>做到</button><button onclick="scoreT(0)" '+(n===5?'disabled':'')+'>未做到</button><button onclick="scoreT(-1)" '+(!n?'disabled':'')+'>撤销</button><button onclick="scoreT(2)" '+(!n?'disabled':'')+'>存档再练</button></div><input type="text" aria-label="专项笔记" placeholder="下次提醒自己的一句话" value="'+esc(r.note)+'" oninput="recordSkill().note=this.value;save()"><div class="small">'+(r.history.length?'往次　'+r.history.join(' · '):'专项成绩独立保存，不影响 12 周计划。')+'</div>'
}
function scoreT(x){let r=recordSkill();if(x===2){r.history.push(r.log.reduce((a,b)=>a+b,0)+'/'+r.log.length);r.log=[]}else if(x===-1)r.log.pop();else if(r.log.length<5)r.log.push(x);save();skillScore()}
show(1)

