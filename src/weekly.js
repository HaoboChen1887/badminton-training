const oldLessons=L
const stages=['发接发与平抽','接杀防守','网前控制','后场出球']
const stage=j=>db.coachOrder?['发球与平抽','接杀防守','前场控制','后场出球'][Math.floor(j/3)]:stages[j<4?0:j<7?1:j<9?2:3]
const phase=i=>i%2?'对抗检验':'找动作'
const pairAt=i=>weeks[Math.floor(i/2)]
const pairTitle=w=>w.shot+' ＋ '+w.move
const vURL=k=>typeof k==='number'?url(k):extras[k][0].length===12?'https://www.bilibili.com/video/'+extras[k][0]+'/':'https://www.youtube.com/watch?v='+extras[k][0]
const pairRefs=w=>[w.s,w.f].map((id,z)=>{let k=z?w.filmF:w.filmS;return findT(id).vids.find(v=>v[0]===k)})
const mainIndex=new Map()
/* HOME */
arrangeWeeks()
if(!db.pairPlan){
 db.earlier={rec:db.rec||{},p:db.p};db.rec={};db.p=0;db.pairPlan=1
}
function rec(){return db.rec[db.p]??={log:[],note:'',status:'未开始',prev:[]}}
const sumLog=(a=[])=>[1,2,3].map(m=>a.filter(x=>(x&m)===m).length)
function totals(a=[]){if(!a.length)return '还未计数';let [h,f,b]=sumLog(a);return '手法 '+h+'/'+a.length+' · 步法 '+f+'/'+a.length+' · 同时做到 '+b+'/'+a.length}
const weekLog=j=>[...(db.rec[2*j]?.log||[]),...(db.rec[2*j+1]?.log||[])]
function weeklyLink(id,n,t){return '<button class="wkLink" data-topic="'+id+'" onclick="jump(this.dataset.topic)"><small>'+n+'</small><b>'+t+'</b><span>↗</span></button>'}
function plan(){
let past=Object.entries(db.earlier?.rec||{}).filter(([i,r])=>r.n||r.note||r.prev?.length||r.status!=='未开始')
A.innerHTML='<div class="spread"><h2>12 周 · 每周一项手法，一项步法</h2><button onclick="exportLog()">导出记录 ↓</button></div><p class="intro">每周两次，每次约两小时，照常轮场。第一次找动作，第二次在对抗中检验同一组合。两次都只记自然出现的机会，最多各 5 球。缺席就顺延。</p>'+guideBox()+'<div class="weeks">'+weeks.map((w,j)=>{
let a=weekLog(j),cur=j===Math.floor(db.p/2)
return '<section class="card weekcard '+(cur?'current':'')+'"><div class="spread"><div class="weekno">第 '+numeric(j+1)+' 周　 /　'+stage(j)+'</div>'+(cur?'<span class="tag good">当前</span>':'')+'</div><h3>'+w.goal+'</h3>'+weeklyLink(w.s,'手法',w.shot)+weeklyLink(w.f,'步法',w.move)+'<div class="pair">'+[2*j,2*j+1].map(i=>{let r=db.rec[i];return '<button class="'+(tick(i)?'done':'')+'" onclick="go('+i+')"><div><strong>'+(i%2?'第二次':'第一次')+' · '+phase(i)+'</strong><br><span>'+(r?.status||'未开始')+(r?.log?.length?' · '+r.log.length+' 球':'')+'</span></div>'+(tick(i)?'✓':'›')+'</button>'}).join('')+'</div>'+(a.length?'<p class="note">'+totals(a)+'</p>':'')+[2*j,2*j+1].map(i=>db.rec[i]?.note?'<p class="note">'+phase(i)+' · '+esc(db.rec[i].note)+'</p>':'').join('')+reviewWeek(j)+homeBlock(w)+'</section>'}).join('')+'</div><p class="note">点手法或步法查动作和视频，点第一次或第二次进入球局。周统计合并两次球局的最新一轮记录，复练前的成绩留在各自的球局中。</p>'+(past.length?'<details class="space"><summary>旧计划记录 · 已单独保存</summary>'+past.map(([i,r])=>'<p>'+pos(i)+'　'+oldLessons[i][1]+' · '+r.status+'　'+r.k+'/'+r.n+' '+esc(r.prev?.join(' · '))+' '+esc(r.note)+'</p>').join('')+'</details>':'')
}
function today(){
let i=db.p,j=Math.floor(i/2),w=pairAt(i),prev=db.rec[i-1],refs=pairRefs(w)
let old=i%2&&prev&&(prev.log?.length||prev.note)?'<div class="pill">本周第一次　'+totals(prev.log)+(prev.note?'<br>'+esc(prev.note):'')+'</div>':''
let cards=[w.s,w.f].map((id,z)=>'<div class="wkUnit">'+weeklyLink(id,z?'步法':'手法',z?w.move:w.shot)+'<p>'+(z?w.foot:w.hand)+'</p>'+videoRef(refs[z])+'</div>').join('')
A.innerHTML='<div class="spread"><select class="topsel" aria-label="选择球局" onchange="go(this.value)">'+Array.from({length:24},(_,k)=>'<option value="'+k+'" '+(i===k?'selected':'')+'>'+pos(k)+'　'+pairAt(k).shot+' · '+phase(k)+(tick(k)?' ✓':'')+'</option>').join('')+'</select><div class="pages"><button aria-label="上一次" onclick="go('+(i-1)+')" '+(!i?'disabled':'')+'>←</button><button aria-label="下一次" onclick="go('+(i+1)+')" '+(i===23?'disabled':'')+'>→</button></div></div><section class="hero wkHero">'+court+'<div><div class="eyebrow">'+pos(i)+'　 /　'+phase(i)+'</div><h1>'+pairTitle(w)+'</h1><p>'+w.goal+'。'+(i%2?w.second:w.first)+'</p></div></section><div class="grid"><div><section class="card"><h3>等场时看这一组</h3><p class="note">'+w.watch+'</p>'+cards+'</section>'+homeBlock(w)+'<details class="space"><summary>两小时怎么安排？</summary><p>按平时习惯热身。第一次等场看手法，再等场看步法。上场只记这一组，局间用手机补记。打满五次机会后照常打，机会少就按实际次数记。</p><p>单打时，'+w.single+'</p><p>右手持拍为例，左手持拍对调左右。点击动作名看完整分解、纠错和更多示范。</p></details></div><div><section class="card"><h3>什么球值得记？</h3><p class="note">'+w.when+'</p><div class="checkPair"><p><b>手法</b>　'+w.passS+'。</p><p><b>步法</b>　'+w.passF+'。</p></div>'+old+'<div class="record" id="score"></div></section></div></div>'
score()
}
function score(){
let i=db.p,r=rec(),a=r.log,n=a.length,full=n>=5
$('score').innerHTML='<div class="spread"><strong>本次已记 '+n+' / 5 球</strong><button class="small" onclick="undo()" '+(!n?'disabled':'')+'>撤销</button></div><p class="note">'+(n?totals(a):'每球选一项，输掉这分也可以算做到。')+'</p><div class="pair marks">'+[3,1,2,0].map(k=>'<button '+(full?'disabled':'')+' class="'+(k===3?'primary':'')+'" onclick="add('+k+')">'+['都没做到','仅手法做到','仅步法做到','两项都做到'][k]+'</button>').join('')+'</div><p class="note">'+(full?(i%2?'本周合计　'+totals(weekLog(Math.floor(i/2))):'第二次继续这组动作，先看哪一项更容易漏掉。'):'机会不足 5 次也可完成。')+'</p><div class="spread space"><label for="st">本次状态</label><select id="st" onchange="rec().status=this.value;save()">'+['未开始','进行中','要复练','已完成'].map(s=>'<option '+(r.status===s?'selected':'')+'>'+s+'</option>').join('')+'</select></div><textarea aria-label="球局笔记" placeholder="给下次留一句提醒…" oninput="rec().note=this.value;save()">'+esc(r.note)+'</textarea><div class="spread"><button onclick="retry()" '+(!n?'disabled':'')+'>存档再练</button><button class="primary" onclick="finish()">'+(i===23?'完成并回顾':i%2?'完成本周 →':'完成，去第二次 →')+'</button></div>'+(r.prev.length?'<p class="small space">往次成绩<br>'+r.prev.map(esc).join('<br>')+'</p>':'')
}
function add(k){let r=rec();if(r.log.length>=5)return;r.log.push(k);if(r.status==='未开始'||r.status==='要复练')r.status='进行中';score();save()}
function undo(){rec().log.pop();score();save()}
function retry(){let r=rec();if(!r.log.length)return;r.prev.push(totals(r.log));r.log=[];r.status='要复练';save();score()}
function finish(){rec().status='已完成';save();db.p===23?show(1):go(db.p+1)}
function exportLog(){
let lines=['每周一项手法，一项步法',db.coachOrder?'建议顺序':'原顺序']
weeks.forEach((w,j)=>{
lines.push('', '第 '+(j+1)+' 周　'+pairTitle(w),w.goal,'居家 · '+atHome[w.s].join(' '),totals(weekLog(j)),...pairRefs(w).map(([k],z)=>(z?w.move:w.shot)+' '+vURL(k)))
for(let i of [j*2,j*2+1]){let r=db.rec[i];lines.push(phase(i)+'　'+(r?.status||'未开始')+'　'+totals(r?.log),...(r?.prev||[]),r?.note||'')}
})
lines.push('旧计划记录')
for(let [i,r] of Object.entries(db.earlier?.rec||{}))if(r.n||r.note||r.prev?.length||r.status!=='未开始')lines.push(pos(i)+'　'+oldLessons[i][1]+'　'+r.status+'　'+r.k+'/'+r.n,...(r.prev||[]),r.note||'')
lines.push('专项练习')
for(let t of topics){let r=db.skills[t.id];if(r)lines.push(t.title+'　'+r.log.reduce((a,b)=>a+b,0)+'/'+r.log.length+'　'+r.history.join('　')+'　'+(r.note||''))}
lines.push('我的收藏',...db.fav.map(i=>clips[i][1]+' '+url(i)))
let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+lines.join('\n')],{type:'text/plain;charset=utf-8'}));a.download='羽毛球每周训练记录.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
function fix(){
let issues=[['发完球接不上第三拍',0],['接发容易往前扑',1],['反手平抽第二拍慢',2],['正手侧总被挤住',3],['接杀挡网太高',4],['反手防守挑不深',5],['杀到身上来不及躲',6],['正手上网后挑不到底',7],['反手搓球时站不稳',8],['后场高远总在脑后打',9],['吊完被重复打后场',10],['短球来不及下压',11]]
A.innerHTML='<h2>上一局，哪一拍最别扭？</h2><p class="intro">展开看对应的一组手法和步法。看视频不会改变当前训练周。</p>'+issues.map(([t,j])=>{j=weeks.indexOf(regular[j]);let w=weeks[j];return '<details><summary>'+t+'</summary><p>第 '+(j+1)+' 周　'+pairTitle(w)+'</p><p>'+w.hand+w.foot+'</p>'+pairRefs(w).map(videoRef).join('')+connect([w.s,w.f])+'<button class="space" onclick="go('+j*2+')">进入第 '+(j+1)+' 周 →</button></details>'}).join('')
}

