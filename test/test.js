const $=x=>document.querySelector(x), main=$('main'), key='manerium.trial.1'
const fresh=()=>({scores:{},mistakes:[],days:[],coins:0,owned:[],theme:0,clock:Date.now()})
let state=fresh(),tab=0,temporary=false
try{state=JSON.parse(localStorage.getItem(key)||localStorage.getItem('manerium.v1')||'null')||state}catch{temporary=true}
function save(){
 try{if(!temporary){localStorage.setItem(key,JSON.stringify(state));snapshot()}}
 catch{temporary=true}
 if(temporary&&!$('#storageWarning')){
 const warning=document.createElement('div');warning.id='storageWarning';warning.className='note'
 warning.textContent='この環境では一時保存です。終了前に記録を書き出してください。'
 document.body.prepend(warning)
 }
}
const date=()=>new Date(Date.now()+9*36e5).toISOString()
const today=()=>Math.floor((Date.parse(date().slice(0,10))-Date.UTC(2027,0,1))/864e5)
const names=['自動','朝','昼','夕方','夜','深夜']
const count=()=>Object.values(state.scores).filter(n=>n>=4).length
const done=i=>(state.scores[i]||0)>=4
const dayKey=()=>date().slice(0,10)
const dayAt=n=>new Date(Date.parse(dayKey())-864e5*n).toISOString().slice(0,10)
const nextLesson=()=>{
 const next=lessons.findIndex((_,i)=>i>=state.jump&&!done(i))
 return next<0?lessons.findIndex((_,i)=>!done(i)):next
}
const dailyDone=()=>state.tasks.includes(dayKey())
function upgrade(){
 if(!state.logins){
  state.coins+=Math.min(120,Math.max(0,Math.floor((Date.now()-state.clock)/600000)))
  state.clock=Date.now()
  state.logins=[]
  state.tasks=[]
  state.history={}
 }
}
function login(){
 const day=dayKey()
 if(state.logins.includes(day))return
 state.logins.push(day);state.coins+=2;save()
}
const list=['ホーム','学習','水族館','ショップ','記録']
const btn=(s,act,c='row')=>'<button class="'+c+'" onclick="'+act+'">'+s+'</button>'
const num=i=>String(i+1).padStart(3,'0')
function show(body,t=1,cls='page'){
 tab=t;main.className=cls;main.innerHTML=body;main.dataset.tab=t
 $('nav').innerHTML=list.map((v,i)=>btn(icon(i)+v,'go('+i+')',i===t?'active':'')).join('')
 scrollTo(0,0)
}
function page(title,html,t=1,caption=''){show('<header>'+(caption?'<small>'+caption+'</small>':'')+'<h1>'+title+'</h1></header>'+html,t)}
function go(i){[home,study,tank,shop,log][i]()}
const drawings=[
'<path fill="#fff" d="M7 17h26v18H7z"/><path fill="#ff7264" d="M2 18 20 3l18 15-4 5-14-12L6 23z"/><path fill="#65def6" d="M16 35V24h8v11"/>',
'<path fill="#60cefc" d="M2 9q10-6 18 1 8-7 18-1v26q-10-5-18 0-8-5-18 0z"/><path fill="white" d="M5 5q7-4 15 2 8-6 15-2v24q-7-4-15 2-8-6-15-2z"/><path stroke="#0186bd" d="M10 12l5 1m-5 5 5 1m10-6 5-1m-5 7 5-1"/><path d="M20 7v23"/>',
'<path fill="#ff7d45" d="M29 20q13-14 9 2 3 15-9 4"/><ellipse cx="17" cy="22" rx="15" ry="12" fill="#ff8546"/><path d="M14 11q9 10 0 22m9-21q9 10 0 20" stroke="white" stroke-width="4"/><circle cx="9" cy="21" r="1.6"/><circle cx="6" cy="6" r="3" fill="#82eafa" stroke="#049ac9"/>',
'<path fill="#ffe2a3" d="M5 14h30v21H5z"/><path fill="#91edff" d="M10 22h9v13h-9zm14 0h7v7h-7z"/><path fill="white" d="M8 4h24l6 11q-4 8-9 1-4 7-9 0-4 7-9 0-5 7-9-1z"/><path fill="#ff715b" d="M8 4h6l-3 12q-5 7-9-1zm10 0h5l2 12q-4 7-9 0zM28 4h4l6 11q-4 8-9 1z"/>',
'<rect x="6" y="6" width="28" height="31" rx="4" fill="white"/><rect x="13" y="3" width="14" height="7" rx="3" fill="#ffd360"/><path stroke="#039eab" d="m11 17 3 3 4-6m-7 13 3 3 4-6"/><path d="M22 18h7m-7 10h7"/>',
'<path d="M4 23C1 0 39 0 36 23Q20 31 4 23Z" fill="#b8f7ff"/><path d="M10 27q2 4-3 7m10-7q3 5-1 10m8-10q-2 5 3 9m3-10q0 5 5 6"/><path d="M20 13c-10 4-4-9 0 0 5-9 10 4 0 0q4 8 0 5t0-5" stroke="#ff5380"/><path d="M12 20v1m16-1v1m-10 0q2 3 4 0"/>',
'<circle cx="20" cy="20" r="13" fill="#c4eafa" stroke-width="5" stroke-dasharray="6 4"/><circle cx="20" cy="20" r="6" fill="white"/>',
'<circle cx="20" cy="20" r="17" stroke="#a25714" fill="#ffce36"/><circle cx="20" cy="20" r="12" fill="#ffad12" stroke="#fff18b"/><path fill="#fffacf" stroke="none" d="m20 9 3 8 7 3-7 3-3 8-3-8-7-3 7-3z"/>',
'<path fill="#ffaaba" d="M14 35 2 19Q1 10 9 11 12 4 17 7q4-6 9 1 7-1 7 5 8 2 4 10L25 35z"/><path stroke="white" d="m9 14 8 15m2-19 1 19m10-17-7 17"/>'
]
const icon=i=>'<svg aria-hidden="true" viewBox="0 0 40 40" fill="none" stroke="#0a2148" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">'+drawings[i]+'</svg>'
const species=['クマノミ','フグ','ウミガメ','タコ','イルカ','カニ','イカ','クジラ','チョウチョウウオ','ナンヨウハギ','タツノオトシゴ','マダイ','シュモクザメ','ジンベエザメ','マンタ','アザラシ','ベルーガ','シャチ','ペンギン','ラッコ','ミズクラゲ','タコクラゲ','アカクラゲ','ゴールデンジェリー']
const animals=species.map((name,i)=>'<span role="img" aria-label="'+name+'" class="pet sheet'+Math.floor(i/8)+' p'+(i%8)+'"></span>')
function dispenser(){
 const balls=[[137,77,-23],[164,74,30],[191,64,-15],[217,74,17],[246,75,-40],[151,98,22],[180,95,53],[209,98,-31],[235,99,8],[138,119,-24],[165,122,12],[195,122,-18],[224,122,58],[249,120,34]]
 const sea=['#ff664e','#24b5bc','#ffbb32','#7598eb']
 const capsule=([x,y,a],i)=>`<g transform="translate(${x} ${y}) rotate(${a})" stroke-width="1.7"><circle r="14" fill="#fff"/><path d="M-14 0a14 14 0 0 0 28 0Z" fill="${sea[i%4]}"/></g>`
 return `<svg class="vendor" viewBox="0 0 390 251" aria-hidden="true" fill="none" stroke="#0b3551" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
 <path fill="#8ddbd7" stroke="none" d="M0 70q65 22 180 4t210 3v150H0Z"/>
 <path fill="#54b9bf" stroke="none" d="M0 148q100-18 190 0t200-9v86H0Z"/>
 <g stroke="#e6fffe" stroke-width="2"><circle cx="61" cy="71" r="6"/><circle cx="73" cy="51" r="3"/><circle cx="329" cy="98" r="4"/><circle cx="312" cy="69" r="9"/></g>
 <path fill="#167c89" stroke="none" d="M14 216q-5-41-14-59v-20q18 10 24 49c-5-66 38-94 26-55l-17 62q40-69 30-28l-14 51zm333 0q-45-80-13-49l22 25q-44-119-5-68l20 63q3-57 19-63v91z"/>
 <path d="M0 211H390V251H0" fill="#f6ede0" stroke="none"/><path d="M0 212H390" stroke="#147585"/>
 <ellipse cx="198" cy="233" rx="111" ry="8" fill="#d5c9b7" stroke="none"/>
 <rect x="112" y="16" width="166" height="212" rx="15" fill="#d74332"/>
 <rect x="109" y="12" width="166" height="211" rx="14" fill="#ff6951"/>
 <rect x="118" y="20" width="148" height="114" rx="8" fill="#ccf3ef"/>
 <path fill="white" d="M119 54l32-32h19l-50 51m0 7 57-58h7l-64 65" stroke="none"/>
 ${balls.map(capsule).join('')}
 <path fill="#ff6951" d="M110 127h164v18H110" stroke="none"/>
 <path d="M119 127h146"/>
 <rect x="152" y="143" width="80" height="71" rx="10" fill="white"/>
 <path d="M162 207v-7q0-10 10-10h40q10 0 10 10v7Z" fill="#173653"/>
 <path d="M241 154h21v25h-21z" fill="#ffcb41"/><path d="M251 160v12" stroke-width="4"/>
 <circle cx="192" cy="166" r="18" fill="#ffc438"/>
 <g class="crank"><rect x="177" y="161" width="30" height="10" rx="4" fill="#fff"/></g>
 <g transform="translate(119 150) scale(.67)" fill="#fff"><path d="M0 21C0-6 36-6 36 21q-18 8-36 0Z"/><path d="M6 25q3 5-3 9m12-9v13m8-13v10m7-10q-2 5 4 9"/><path d="M10 15v1m16-1v1"/></g>
 <path d="M122 224v6h20v-6m100 0v6h20v-6" fill="#103556"/>
 </svg>`
}
let lastHour
function chooseBuddy(i){
 if(i!==-1&&!state.owned.includes(i))return
 state.buddy=i;save();home()
}
function habitat(img,x){
 const i=state.buddy
 if(!state.owned.includes(i))return `<img class="habitat" src="../${img}.webp" style="width:${img*100}%;left:-${x*(img-1)}%" alt="ミズクラゲ"><button class="booth" aria-label="入館受付" onclick="tank()"></button>`
 return `<div class="openSea"></div><button class="buddy" onclick="inspectPet(${i})" aria-label="${species[i]}">${petArt(i)}</button><button class="admission" onclick="tank()">入館受付　›</button>`
}
function home(){
 lastHour=date().slice(0,13)
 const h=+date().slice(11,13), n=state.theme|| (h<5?5:h<8?1:h<17?2:h<19?3:4)
 const [img,x,lx,sea,sky]=[null,[3,0,0,'#9ce1ff','#89d6ef'],[2,0,0,'#2acff3','#70edff'],[3,50,42.2,'#e199b7','#9574dc'],[2,100,73,'#031d46','#063466'],[3,100,84.4,'#031934','#0e3463']][n]
 login()
 const paused=pausedLesson(),id=paused?.i??nextLesson(),d=id<0,i=d?lessons.length-1:id,night=n>=4
 show(`<div style="--lx:${lx}%;--sea:${sea};--sky:${sky};--ink:${night?'white':'#071b43'};--paper:${night?'#052153':'white'}" class="home tone${n}">
 <div class="hud">${wordmark(n)}<button class="gear" aria-label="設定" onclick="settings()">${icon(6)}</button><div class="wallet"><b>${icon(7)} ${state.coins}</b><b>${icon(8)} ${state.points}</b></div><div class="level">Lv.${1+Math.floor(count()/3)} <progress value="${count()%3}" max="3"></progress></div></div><div class="hero">
 ${habitat(img,x)}</div>
 <div>${dailyBar()}<div class="ticket"><b>No.${num(i)}<br>/ ${lessons.length}</b><div>第${chapterOf(i)+1}章　${d?'修了':'第'+(i+1)+'講'}<strong>${d?'最後の講まで到達！':lessons[i].title}</strong></div></div>
 ${btn(paused?(paused.at+1)+'問目から再開 ▶':d?'復習する':count()?'続きから ▶':'学習する ▶',paused?'resumeLesson()':d?'study()':'lesson('+i+')',d?'primary mint':'primary')}</div></div>`,0,'')
}
const yen=n=>Math.round(n).toLocaleString('ja-JP')+'円'
function sim(){
 const a=+$('#rate').value,b=+$('#years').value,p=1e6*(1+a*b/100),c=1e6*(1+a/100)**b
 $('#r').textContent=a+'%';$('#y').textContent=b+'年'
 $('#chart').innerHTML='単利　'+yen(p)+'<div class="bar" style="width:'+100*p/c+'%"></div>複利　'+yen(c)+'<div class="bar" style="background:#ed4965"></div>差額　'+yen(c-p)
}
let queue,pos,score,current,options,locked
function getQ(id){
 const [i,j]=id.split('-').map(Number),q=j>=20?labFor(id).qs[(j-20)%3]:i<31&&j===5?plus[i]:lessons[i].qs[j]
 if(i===0&&(j===2||j===4))return [q[0].replace('同じ条件で','100万円を年5%で'),...q.slice(1)]
 if(q.length===6)return q
 const [,v,u]=q[1].match(/^(-?[\d.]+)(.*)$/),n=Number(v),step=Math.abs(n)>=100?10:Math.abs(n)>=1?1:0.1
 const alt=[...new Set([n*2,n/2,n+step,n+2*step,n+3*step,n+4*step].map(a=>+a.toFixed(2)).filter(a=>a!==n&&(!Number.isInteger(n)||Number.isInteger(a))))].slice(0,3)
 return [q[0],q[1],...alt.map(a=>a+u),q[2]+' ＝ '+q[1]]
}
function settings(){
 page('設定',backups()+soundSettings()+'<article>水槽の時間帯<select onchange="state.theme=+this.value;save();home()">'+names.map((x,i)=>'<option value="'+i+'" '+(state.theme===i?'selected':'')+'>'+x+'</option>').join('')+'</select></article><p>この端末に保存中。機種変更前に書き出してください。</p>'+btn('記録を書き出す','backup()')+'<article>記録を復元<input type="file" accept=".json" style="width:100%" onchange="restore(this.files[0])"></article>'+btn('戻る','home()'),4)
}
function backup(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'}));a.download='manerium-'+date().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
async function restore(file){
 if(!file)return
 try{
 const s=JSON.parse(await file.text()),valid=(n,max)=>Number.isSafeInteger(n)&&n>=0&&n<=max
 if(!valid(s.theme,5)||!valid(s.coins,1e8)||!valid(s.clock,Date.now()+600000)||!Array.isArray(s.days)||!s.days.every(d=>/^\d{4}-\d\d-\d\d$/.test(d))||!s.owned.every(i=>valid(i,199))||!s.mistakes.every(validQuestion)||(s.marks!==undefined&&(!Array.isArray(s.marks)||!s.marks.every(validQuestion)))||(s.paused!=null&&!validRun(s.paused))||Array.isArray(s.scores)||!Object.entries(s.scores).every(([k,v])=>String(+k)===k&&valid(+k,364)&&valid(v,5)))throw Error()
 if(new Set(s.owned).size!==s.owned.length||!Array.isArray(s.owned)||!Array.isArray(s.mistakes))throw Error()
 if(s.logins!==undefined&&(![s.tasks,s.logins].every(a=>Array.isArray(a)&&a.every(d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)))||!s.history||!Object.values(s.history).every(n=>valid(n,1e6))))throw Error()
 if(s.trial){
   if(s.trial!==1||!s.tanks||!s.quests||!s.passed||!s.copies||!s.schedule||!s.history||!s.music||!s.attempts)throw Error()
   JSON.stringify(s,(k,v)=>{if(typeof v==='string'&&!/^[0-9_-]+$/.test(v))throw Error();return v})
  }
  if(confirm('現在の記録をバックアップの内容に置き換えますか？')){state=s;upgrade();initTrial();updateArt();expand();login();save();home()}
 }catch{alert('マネリウムのバックアップを確認してください。')}
}
const sections=['潮だまり','珊瑚の庭','青い水路','沈没船','深い海','海底遺跡','海の門']
const unique=(a,x)=>{if(!a.includes(x))a.push(x)}
function initTrial(){
 if(!state.trial){
  Object.assign(state,{trial:1,passed:[],rescued:[],tickets:1,quests:{},studyLog:{},schedule:{},points:0,copies:{},draws:0,rareGap:0,album:[],buddy:-1,care:{},tanks:[[],[],[]],music:[0,0,30],special:[],jump:0,bonus:{},chests:[],seconds:{},attempts:{}})
  if(Object.values(state.scores).some(v=>v>=4)&&state.history[dayKey()]>0&&Object.keys(state.history).length===1&&state.days.length===1)unique(state.passed,dayKey())
  state.owned.forEach((i,n)=>{state.copies[i]=1;state.tanks[n%3].push(i)})
 }
}
const todayData=()=>state.quests[dayKey()]??={right:0,best:0,series:0,fixed:0,claimed:[],lessons:0}
const passedToday=()=>state.passed.includes(dayKey())
function streak(offset=passedToday()?0:1){
 let k=0
 while(state.passed.includes(dayAt(offset+k))||state.rescued.includes(dayAt(offset+k)))k++
 return k
}
const canSave=()=>state.tickets>0&&!state.passed.includes(dayAt(1))&&!state.rescued.includes(dayAt(1))&&state.passed.includes(dayAt(2))
function rescue(){
 if(!canSave())return
 state.tickets--;state.rescued.push(dayAt(1));save();log()
}
function missions(){
 const q=todayData()
 return [['授業を1コマ合格',q.lessons,1,'study()'],['3問連続で正解',q.best,3,'dailyQuiz()'],q.claimed.includes(2)?['ミッション達成',1,1,'dailyQuiz()']:state.mistakes.length?['苦手を1問克服',q.fixed,1,'review()']:q.fixed?['見直し完了',1,1,'dailyQuiz()']:['合計5問正解',q.right,5,'dailyQuiz()']]
}
function pay(){
 const d=todayData()
 missions().forEach((m,i)=>{if(m[1]>=m[2]&&!d.claimed.includes(i)){state.coins+=4;d.claimed.push(i)}})
}
function dailyBar(){
 const q=todayData()
 return '<div class="dailybar">'+btn('ログイン ✓　連続 '+streak()+'日','log()','chip')+btn('今日の課題　'+(q.claimed.length+Number(dailyDone()))+'/4','challenge()','chip')+'</div>'
}
function challenge(){
 login()
 page('今日の課題',tasksView(),1,Number(dayKey().slice(5,7))+'月'+Number(dayKey().slice(8))+'日')
}
const unlocked=i=>done(i)||i<=Math.max(state.jump,nextLesson())
function isLocked(i){return !unlocked(i)}
const stars=i=>!done(i)?'':state.scores[i]===5?'★★★':state.repeated?.[i]?'★':'★★'
function chest(u){
 if(!lessons.slice(starts[u],starts[u+1]).every((_,j)=>done(j+starts[u])))return page('海域の宝箱','この海域の全コマに合格すると開きます。'+btn('戻る','study('+u+')'))
 if(!state.chests.includes(u)){state.chests.push(u);state.coins+=20;state.tickets++;save();tone(880)}
 page('宝箱　開封済み','<article>'+chestArt(chapterOf(starts[u]),true)+'コイン 20枚 ・ お守り券 1枚</article>'+officeLink(chapterOf(starts[u]))+(u+1<starts.length?btn('次の海域へ　›','study('+(u+1)+')','primary'):'')+btn('マップへ','study('+u+')'))
}
let target,wrong,challengeDay
function gate(i){
 target=i
 page('第'+(i+1)+'講へ飛び級','<article>手前の範囲から5問。4問正解で先に進めます。飛ばした授業の星と報酬は残ります。</article>'+btn('テストに挑戦','exam('+i+',-3)','primary')+btn('マップに戻る','study()'))
}
function lesson(i,slide=0){
 if(isLocked(i))return gate(i)
 const l=lessons[i],src=sources[l.ref],question=getQ(i+'-1')
 const slides=[displayPrint(chapterOf(i),'lessonPrint')+'<p>'+l.story+'</p>'+(l.chart?diagram(l):''),
 '<div class="tip">'+icon(5)+'<p>'+l.key+'</p></div><div class="example">'+question[0]+'<details class="worked"><summary>答えと計算を見る</summary><strong>'+question[1]+'</strong>'+question[5]+'</details></div>',
 i===0?'<b>100万円を運用</b><p>年利 <span id="r"></span><input id="rate" aria-label="年利" type="range" value="5" min="0" max="10" oninput="sim()">期間 <span id="y"></span><input aria-label="期間" id="years" type="range" min="1" max="30" value="2" oninput="sim()"></p><div id="chart"></div>':''].filter(Boolean)
 page(l.title,'<article class="slides">'+slides[slide]+'</article><small>仮定の数値　<a target="_blank" rel="noopener" href="'+src[1]+'">参考資料</a></small>'+
 (slide===slides.length-1?btn('5問に挑戦','start('+i+')','primary'):btn('次へ　›','lesson('+i+','+(slide+1)+')','primary'))+
 (slide?btn('前へ','lesson('+i+','+(slide-1)+')','plain'):'')+btn('マップに戻る','study('+zoneOf(i)+')','plain'),1,'第'+(i+1)+'講　 •　'+(slide+1)+' / '+slides.length)
 if(i===0&&slide===2)sim()
}
function start(i){
 if(lockedLesson(i))return gate(i)
 const a=pausedLesson()
 if(a?.i===i)return resumeLesson()
 if(a&&a.responses.length&&!confirm('第'+(a.i+1)+'講の途中です。中断したクイズを終了して新しい5問を始めますか？'))return
 current=i;queue=i<31?pool([i]):Array.from({length:5},(_,j)=>i+'-'+(j*3+Math.floor(Math.random()*2)))
 const c=chapterOf(i),offset=i-chapters[c]
 if(offset%5===4){
  const index=offset%10===4?13+c:c
  queue[4]=chapters[c]+'-'+(20+index*3+Math.floor(offset/10)%3)
 }
 begin()}
function lockedLesson(i){return !unlocked(i)}
function pool(ids){return ids.flatMap(i=>lessons[i].qs.map((_,j)=>i+'-'+j))}
function shuffled(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function exam(i,mode){
 if(mode!==-3&&lockedLesson(i))return gate(i)
 current=mode;target=i
 const end=mode===-3?i:i+1
 const first=mode===-3?Math.max(0,i-10):mode===-6||mode===-7?starts[zoneOf(i)]:chapters[chapterOf(i)]
 const ids=Array.from({length:end-first},(_,k)=>k+first)
 queue=shuffled(pool(ids).filter(x=>mode!==-7||+x.split('-')[0]<31||+x.split('-')[1]%3===2)).slice(0,5)
 if(queue.length<5)queue=shuffled(pool(ids)).slice(0,5)
 begin()
}
function review(){if(!state.mistakes.length)return challenge();current=-1;queue=state.mistakes.slice().sort((a,b)=>difficulty(b)-difficulty(a)).slice(0,5);begin()}
function dailyQuiz(){
 current=-2;challengeDay=dayKey()
 let ids=pool(lessons.map((_,i)=>i).filter(i=>done(i)||(!count()&&!i)))
 ids=[...new Set([...state.mistakes,...dueNow(),...shuffled(ids)])]
 const due=id=>state.mistakes.includes(id)?-1-difficulty(id):state.schedule[id]?.due??Date.parse(dayKey())+.5
 queue=ids.sort((a,b)=>due(a)-due(b)).slice(0,5);begin()
}
function begin(){responses=[];region=zoneOf(+queue[0].split("-")[0]);wrong=[];pos=score=0;if(current>=0){checkpoint();save()}quiz()}
function quiz(){
 locked=false;const q=getQ(queue[pos]);options=shuffled(q.slice(1,5))
 const mode=current>=0?lastOf(current)?'海の門 ・ ボス戦':'4問正解で合格':['苦手復習','今日の課題','飛び級','解き直し','中間試験','寄り道','秘密の海域','発展問題','特別授業','資料室','月間実力テスト','あとで解く'][-current-1]
 page(q[0],trackQuiz()+bossGauge()+exhibit(queue[pos])+'<div id="choices">'+options.map((a,i)=>btn(a,'answer('+i+')')).join('')+btn('わからない','answer(4)','plain')+(current===-11?'':hintFor(queue[pos]))+'</div><div id="feedback"></div>',1,mode+'　'+(pos+1)+' / '+queue.length)
}
function answer(i){
 if(locked)return;locked=true;login()
 const id=queue[pos],q=getQ(id),ok=options[i]===q[1],d=todayData()
 const old=state.mistakes.includes(id)
 responses.push(i===4?4:q.slice(1,5).indexOf(options[i]));checkpoint()
 state.mistakes=state.mistakes.filter(x=>x!==id)
 if(ok){score++;d.right++;d.series++;d.best=Math.max(d.best,d.series);if(old)d.fixed++}
 else{state.struggles??={};state.struggles[id]=difficulty(id)+1;wrong.push(id);state.mistakes.push(id);d.series=0}
 const n=ok&&!old?Math.min(4,(state.schedule[id]?.n??-1)+1):0
 state.schedule[id]={n,due:Date.parse(dayKey())+(old||!ok?1:[1,3,7,14,30][n])*864e5}
 const a=state.attempts[dayKey()]??={total:0,right:0};a.total++;a.right+=Number(ok)
 pay();save();if($('.foe')&&current>=0&&lastOf(current))$('.foe').outerHTML=bossGauge();tone(ok?760:235)
 $('.trackQuiz').outerHTML=trackQuiz()
 showAnswer(q,responses[pos])
}
function retry(){queue=wrong.slice();current=-4;begin()}
function next(){
 if(!locked)return;locked=false;if(++pos<queue.length){if(current>=0){checkpoint();save()}return quiz()}
 if(current>=0)delete state.paused
 login()
 const day=dayKey(),ok=score>=4,d=todayData()
 let msg='',actions='',earned=''
 if(current>=0){
  if(ok){
   const oldLevel=levelNow();if(!done(current)){state.coins+=20;msg='初回報酬 ＋20コイン'}
   unique(state.passed,day);d.lessons++
   state.scores[current]=Math.max(state.scores[current]||0,score)
   msg=stars(current)+'　'+msg
   if(lastOf(current)){msg='番人クリア！　'+msg;tone(880);tone(1320,.18)}
   const i=current+1
   expand();actions+=milestone(oldLevel);const upcoming=i<lessons.length&&!done(i)?i:nextLesson()
   if(upcoming>=0)actions+=btn('第'+(upcoming+1)+'講へ　›','lesson('+upcoming+')','primary')
   if((starts.includes(i)||i===365)&&!state.chests.includes(zoneOf(current)))actions=btn(chestArt(chapterOf(current),false)+' 海域の宝箱へ','chest('+zoneOf(current)+')','boxLink')+actions
   if(current%5===0||lastOf(current)){const a=chapterOf(current)+(current%10===5?13:0);actions+=btn('資料を読む　'+labData[a].title,'startLab('+a+')')}
   actions+=btn('発展問題に挑戦','advanced('+current+')')
  }else{if(!done(current))(state.repeated??={})[current]=1;msg='あと'+(4-score)+'問で合格';actions=btn('もう一度挑戦','start('+current+')','primary')}
  state.history[day]=(state.history[day]||0)+1
 }else if(current===-1||current===-4){msg=wrong.length?'あと'+wrong.length+'問':'復習完了 ✓'}else if(current===-2){
  if(challengeDay!==day)msg='日付が変わりました'
  else if(score>=3&&!dailyDone()){state.tasks.push(day);state.coins+=10;msg='今日の課題 ＋10コイン'}
  else msg=dailyDone()?'今日の課題　達成済み':'3問正解で達成'
  actions=btn('今日の課題へ','challenge()')
 }else if(current===-3){
  if(ok){state.jump=Math.max(state.jump,target);msg='飛び級合格';actions=btn('第'+(target+1)+'講へ','lesson('+target+')')}
  else msg='4問正解で飛び級できます'
 }else if(current===-12){msg=wrong.length?'もう一度確認':'復習完了 ✓';actions=btn('保存した問題へ','notebook()')}else if(current===-11){msg=gradeMonth();actions=testReport()+btn("実力を見る","log(1)")
 }else if(current<=-5){
  if(current===-10){if(target>=museumStart)earned=logJob(target-museumStart);actions=btn('資料室へ','labList()')}
  const id=current+'_'+target
  if(score===queue.length&&!state.special.includes(id)){state.special.push(id);state.points+=2;msg='満点！ 交換ポイント ＋2'}
  else msg=state.special.includes(id)?'クリア済み ✓':'初回満点で交換ポイント ＋2'
 }
 if(current===-10&&target>=museumStart&&score<3)msg=score>=2?'合格！':'あと'+(2-score)+'問で合格'
 unique(state.days,day);pay();save()
 finishView(msg,actions,earned)
}
const plus=[
['利息の差が2年後に生じる理由は？','初年の利息にも付利','年利が上がる','元本を追加した','手数料が増えた','利息が翌年の計算対象になるためです。'],
['単利で利率を半分、期間を倍にすると利息合計は？','同額','倍','半分','4倍','率と期間の積は変わりません。'],
['年利を倍、元本を半分にすると1年の利息は？','同額','半分','倍','4倍','元本と率の積で決まります。'],
['利益も元本も2倍。年間収益率は？','同じ','2倍','半分','4倍','分子と分母が同じ倍率です。'],
['今月3万円黒字、翌月4万円赤字。合計は？','1万円赤字','7万円黒字','1万円黒字','7万円赤字','3−4＝−1万円。'],
['手取り30万円、支出24万円。貯蓄率は？','20%','25%','80%','6%','6÷30＝0.2。'],
['月千円で初月無料。最初の1年でいくら？','11,000円','12,000円','10,000円','1,000円','11か月分です。'],
['月3万円を10回積み立て、現在33万円。利益は？','3万円','33万円','30万円','10万円','残高から入金額を引きます。'],
['目標72万円、貯蓄24万円。1年なら毎月いくら？','4万円','6万円','8万円','2万円','48÷12＝4。'],
['90万円で月18万円を支出。月3万円減らすと何か月延びる？','1か月','3か月','2か月','6か月','5か月から6か月になります。'],
['100円の商品を10%ずつ2回値上げすると？','121円','120円','110円','122円','110円の10%は11円。'],
['価格が25%上がると一定予算で買える量は元の何%？ 端数可。','80%','75%','125%','25%','1÷1.25＝0.8。'],
['15000円を1ドル150円から125円の時に替えると何ドル多く買える？','20ドル','25ドル','15ドル','50ドル','120−100＝20。'],
['200ドル保有。1ドル140円から155円になると？','3000円増','3000円減','1500円増','変わらない','15円×200ドル。'],
['現金30万、株70万。現金を40万追加。株の比率は？','50%','70%','40%','30%','70÷140＝0.5。'],
['総額300万円のうち株200万円。総額一定で株を60%にするには？','20万円減らす','20万円増やす','80万円減らす','変更なし','目標180万円です。'],
['100株ずつ900円と1100円で買う。平均単価は？','1000円','2000円','900円','1050円','同じ株数なので単純平均です。'],
['株価が半分で株数が2倍。時価総額は？','同じ','2倍','半分','4倍','掛け算で相殺されます。'],
['取得800円、現在750円で200株の評価損益は？','1万円の損','1万円の益','5千円の損','50円の損','−50×200＝−10000。'],
['10%安が2日続くと元の何%？','81%','80%','90%','79%','0.9×0.9＝0.81。'],
['1000円から800円に下落。10%戻すとあと何円必要？','120円','100円','200円','80円','800×1.1＝880。'],
['中間10円、期末30円を100株ずつ受け取る。合計は？','4000円','3000円','1000円','8000円','40×100。'],
['株価も年配当も2割下落。利回りは？','同じ','2割増','2割減','半分','分子も分母も0.8倍。'],
['EPSが120円から80円に。配当40円なら新しい配当性向は？','50%','33%','67%','80%','40÷80。'],
['配当100円を20%減配。そこから元に戻す増配率は？','25%','20%','15%','10%','20÷80。'],
['200株で1株30円安、配当20円。総損益は？','2000円の損','6000円の損','4000円の益','2000円の益','−10×200。'],
['純利益2倍、期中平均株数も2倍。EPSは？','同じ','2倍','4倍','半分','両方2倍のためです。'],
['PER12倍でEPS150円。株価は？','1800円','1250円','1500円','1200円','12×150。'],
['PBR0.8倍で株価1200円。BPSは？','1500円','960円','1200円','800円','1200÷0.8。'],
['売上2倍、営業利益3倍。営業利益率は元の何倍？','1.5倍','2倍','3倍','6倍','3÷2＝1.5。'],
['株価1200円、EPS40円、配当36円。PERと配当性向は？','30倍と90%','15倍と45%','30倍と45%','15倍と90%','1200÷40＝30、36÷40＝0.9。']]
function advanced(i){target=i;current=-8;queue=[i+'-'+(i<31?5:14)];begin()}
const rarities=['N','R','SR','SSR','UR']
const grades=[0,0,1,0,2,0,0,3,0,1,1,0,2,3,2,1,3,3,1,2,0,1,2,4]
populate()
let banner=0
function candidates(r){
 const all=grades.flatMap((g,i)=>g===r?[i]:[])
 if(!banner)return all
 const season=Math.floor(((new Date(dayKey()).getUTCMonth()+1)%12)/3)
 const group=banner===1?[0,1,2,8,9,10,12,13,14,23]:[[3,4,7,15,16,17,18,19,20,21,22,23],[0,5,9,10,11,12,16,19,20,21,23],[0,1,2,4,7,8,9,10,13,14,21,23],[1,3,5,6,7,10,11,12,15,18,22,23]][season]
 const favored=all.filter(i=>(banner!==1||reefIndex===1)&&group.includes(i)||(i>=24&&(banner===1?Math.floor((i-24)/16)===reefIndex||i>=120&&i%6===reefIndex:i%4===season)))
 return favored.length?favored:all
}
let reefIndex=1
function pick(){
 const r=Math.random()*100
 let grade=r<45?0:r<75?1:r<92?2:r<99?3:4
 if(state.rareGap>=29)grade=Math.max(3,grade)
 if(state.draws>=9)grade=Math.max(2,grade)
 state.rareGap=grade>=3?0:state.rareGap+1;state.draws=grade>=2?0:state.draws+1
 const bag=candidates(grade)
 return bag[Math.floor(Math.random()*bag.length)]
}
function catchOne(i){
 const n=state.copies[i]||0
 state.copies[i]=Math.min(10,n+1)
 if(!n){state.owned.push(i);state.tanks[state.tanks.map(t=>t.length).indexOf(Math.min(...state.tanks.map(t=>t.length)))].push(i)}
 else state.points+=n>=10?5:1
 return n===0?'新発見':n>=10?'交換＋5':'成長 '+(n+1)+'/10'
}
function draw(n){
 if(![1,10].includes(n)||state.coins<20*n)return
 const stage=$('.machine')
 if(!stage||stage.classList.contains('turning'))return
 stage.classList.add('turning')
 state.coins-=20*n
 const results=Array.from({length:n},()=>{const i=pick();return {i,tag:catchOne(i)}})
 state.album=[...results.map(x=>x.i),...state.album].slice(0,60);save()
 haul=results
 tone(300);tone(390,.14);tone(250,.31)
 setTimeout(()=>{if(stage.isConnected)revealCatch()},480)
}
function shop(){
 const names=['通常','海域別','季節限定']
 names[2]=['冬の海','春の海','夏の海','秋の海'][Math.floor(((new Date(dayKey()).getUTCMonth()+1)%12)/3)]
 show('<div class="shopTop"><h1>海のショップ</h1><b>'+icon(7)+state.coins+'</b></div>'+storeTabs(false)+'<div class="tabs">'+names.map((s,i)=>btn(s,'banner='+i+';shop()',banner===i?'picked':'tab')).join('')+'</div>'+(banner===1?'<div class="tabs">'+btn('‹','reefIndex=(reefIndex+5)%6;shop()','tab')+['回遊の海','珊瑚礁','深海','氷海','磯の浜','漂う海'][reefIndex]+btn('›','reefIndex=(reefIndex+1)%6;shop()','tab')+'</div>':'')+'<div class="machine theme'+banner+'">'+dispenser()+'<button class="handle" aria-label="ハンドルを回す 20コイン" '+(state.coins<20?'disabled':'onclick="draw(1)"')+'></button></div><div class="counter"><div class="tabs">'+[1,10].map(n=>'<button class="draw" '+(state.coins<20*n?'disabled':'onclick="draw('+n+')"')+'>'+n+'回 '+icon(7)+20*n+'</button>').join('')+'</div><small>SR以上 最大'+(10-state.draws)+'回 ・ SSR以上 最大'+(30-state.rareGap)+'回</small></div>'+
 '<details><summary>出現率と履歴</summary>全ガチャ共通で10回以内にSR以上、30回以内にSSR以上。保証時は下位の抽選結果を保証ランクに引き上げます。各ランク内は均等です。'+rarities.map((r,i)=>'<p>'+r+' '+[45,30,17,7,1][i]+'%　'+candidates(i).map(k=>species[k]).join('・')+'</p>').join('')+'<p>履歴　'+(state.album.map(i=>species[i]).join('・')||'まだありません')+'</p></details>'+catchShelf(),3,'store');bindHandle()
}
const price=i=>[6,12,25,60,150][grades[i]]
function collection(){return bestiary(0,...bookState[0])}
function redeem(i){if(state.owned.includes(i)||state.points<price(i))return;state.points-=price(i);catchOne(i);save();inspectPet(i)}
function inspectPet(i,origin){
 if(origin!==undefined)petOrigin=origin;else if(!main.querySelector('.portrait'))petOrigin=tab===3?2:tab===2?3:0
 const n=state.copies[i]||0,c=state.care[i]||{}
 page(species[i],'<div class="portrait scenic" style="'+seaStyle(i%12)+'" onclick="greet()">'+petArt(i)+'</div>'+fieldNote(i)+(state.legacy.includes(i)?btn(c.modern?'以前の姿に戻す':'新しい姿にする','changeArt('+i+')'):'')+(n?'<article>'+(i>=188?'幻想　':i>=120?'色違い　':'')+(evolved(i)?'進化済み':'Lv.'+n)+'　なつき度 '+(c.love||0)+'</article>'+btn(state.buddy===i?'相棒を外す':'相棒にする','chooseBuddy('+(state.buddy===i?-1:i)+')','primary')+
 (c.fed===dayKey()?'<div class="fedToday">ごはん ✓</div>':btn('ごはんをあげる','feed('+i+')'))+
 btn('着せ替え　'+['なし','王冠','リボン'][c.hat||0],'dress('+i+')')+
 (n>=5||evolved(i)?btn('色違いに切替','paint('+i+')'):'<small>色違いまで あと'+(5-n)+'匹</small>')+
 btn('水槽を選ぶ','place('+i+')'):
 (state.points>=price(i)?btn('交換　'+price(i)+' pt','redeem('+i+')','primary'):'<div class="shortfall">交換まであと '+(price(i)-state.points)+' pt</div>'))+petReturn(petOrigin),[4,3,3,2][petOrigin])
}
function petArt(i){const c=state.care[i]||{};return '<span style="--speed:'+(2+i%9*.24)+'s;--tilt:'+(i%2?6:-6)+'deg" class="petart '+motion(i)+' '+(state.copies[i]>=2||evolved(i)?'dance':'')+(evolved(i)?' finalform':'')+'"><span style="display:block;filter:hue-rotate('+(c.alt?140:0)+'deg)">'+animals[i]+'</span><b>'+(['','♛','⋈'][c.hat||0]||'')+'</b></span>'}
function feed(i){const c=state.care[i]??={};if(c.fed!==dayKey()){c.fed=dayKey();c.love=(c.love||0)+1;save();inspectPet(i);greet(true)}}
function dress(i){const c=state.care[i]??={};c.hat=((c.hat||0)+1)%3;save();inspectPet(i)}
function paint(i){const c=state.care[i]??={};c.alt=!c.alt;save();inspectPet(i)}
const rooms=['珊瑚の庭','外洋の窓','夜の深海']
function place(i){expand();page('水槽を選ぶ',rooms.map((s,k)=>btn(s,'movePet('+i+','+k+')')).join(''),2)}
function movePet(i,k){state.tanks=state.tanks.map(t=>t.filter(j=>j!==i));state.tanks[k].push(i);save();room(k,Math.floor((state.tanks[k].length-1)/8))}
const visitors=()=>11+Math.floor(count()/3)+thresholds.reduce((v,n,j)=>v+(count()>=n?4+3*j:0),0)+state.owned.length*2+state.tanks.filter(t=>t.length).length*3+state.owned.filter(evolved).length+Object.values(state.care).reduce((s,c)=>s+(c.love||0),0)
const capacity=()=>Math.min(10,4+Math.floor(visitors()/20))
const cash=()=>Math.max(0,Math.min(capacity(),Math.floor((Date.now()-state.clock)*capacity()/864e5)))
function collect(){const c=cash();if(c)state.income[dayKey()]=(state.income[dayKey()]||0)+c;state.clock=c===capacity()?Date.now():Math.round(state.clock+c*864e5/capacity());state.coins+=c;save();tank()}
function tank(){
 expand();page('水族館',reception()+btn('図鑑','log(2)'),2)
}
let monthDelta=0
function log(t=0){
 const now=new Date(dayKey()),first=new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth()+monthDelta,1)),ym=first.toISOString().slice(0,7),end=new Date(Date.UTC(first.getUTCFullYear(),first.getUTCMonth()+1,0)).getUTCDate()
 const stats=Object.entries(state.attempts).filter(([d])=>d.startsWith(ym)).reduce((a,[d,v])=>[a[0]+v.right,a[1]+v.total],[0,0])
 const stamp=Array.from({length:end},(_,i)=>{const d=ym+'-'+String(i+1).padStart(2,'0');return '<div class="'+(state.passed.includes(d)?'stamp ':'')+(d===dayKey()?'todayRing':'')+'">'+(i+1)+'<small>'+(state.tasks.includes(d)?'★':state.rescued.includes(d)?'券':state.passed.includes(d)?'✓':state.logins.includes(d)?'•':'')+'</small></div>'}).join('')
 const calendar='<div class="pass">'+monthSummary(ym)+'<div class="tabs">'+btn('‹','monthDelta--;log()','tab')+ym.slice(0,4)+'年'+Number(ym.slice(5))+'月'+btn('›','monthDelta++;log()','tab')+'</div><div class="cal">'+[...'日月火水木金土'].map(d=>'<b>'+d+'</b>').join('')+'<i></i>'.repeat(first.getUTCDay())+stamp+'</div><small>• ログイン　✓ 合格　★ 課題達成</small></div>'+(canSave()?btn('お守り券で昨日の連続記録を守る','rescue()'):'<div class="rescue">お守り券　'+state.tickets+'枚</div>')
 const ability='<article><h2>'+ym+'　正答率 '+(stats[1]?Math.round(100*stats[0]/stats[1])+'%':'—')+'</h2>正解 '+stats[0]+' / '+stats[1]+'問 ・ 学習 '+Math.floor(Object.entries(state.seconds).filter(([d])=>d.startsWith(ym)).reduce((s,[d,v])=>s+v,0)/60)+'分<h2>直近7日間</h2>'+Array.from({length:7},(_,k)=>{const d=dayAt(6-k),a=state.attempts[d],pct=a?Math.round(a.right/a.total*100):0;return '<small>'+d.slice(5)+'　'+(a?pct+'%':'—')+'</small><div class="bar" style="width:'+pct+'%"></div>'}).join('')+'</article><article><h2>海域別の最高点</h2>'+annualScores()+'</article>'
 const album=btn('絵はがき帳　'+printCount()+' / 12　›','gallery()')+trophies()+'<h2>図鑑　'+state.owned.length+' / 200</h2>'+bestiary(1,...bookState[1])+tickets()
 page('海のパスポート','<div class="tabs">'+['記録','実力','収集'].map((s,i)=>btn(s,'log('+i+')',t===i?'picked':'tab')).join('')+'</div>'+[calendar+passport(ym.slice(0,4))+yearGrid(ym.slice(0,4)),(ym===dayKey().slice(0,7)?monthBadge(ym):state.tests?.[ym]!==undefined?'<article>月間テスト　'+state.tests[ym]+' / 10</article>':'')+notebookLink()+studyDesk()+radar()+ability,album][t]+btn('設定・バックアップ','settings()'),4)
}
let audioCtx,beat=0,region=0
function tone(freq,delay=0,channel=2){
 if(!state.music[channel]||!audioCtx||document.hidden)return
 const t=audioCtx.currentTime+delay,o=audioCtx.createOscillator(),a=audioCtx.createGain()
 o.frequency.value=freq;if(channel===1)o.frequency.exponentialRampToValueAtTime(freq*1.8,t+.16)
 a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(state.music[channel]*.0007,t+.04);a.gain.exponentialRampToValueAtTime(.0001,t+(channel===2?.26:channel===1?.19:1.9));o.connect(a);a.connect(audioCtx.destination);o.start(t);o.stop(t+2)
}
function soundSettings(){return '<article>'+['海域BGM','水の環境音','効果音'].map((s,i)=>s+'<input type="range" min="0" max="100" value="'+state.music[i]+'" oninput="state.music['+i+']=+this.value;save()" onchange="tone(550,0,'+i+')">').join('')+'</article>'}
document.addEventListener('click',()=>{
 if(window.AudioContext){audioCtx??=new AudioContext();if(audioCtx.state==='suspended')audioCtx.resume()}
})
setInterval(()=>{
 if(document.hidden)return
 if(tab===1&&(document.querySelector('#choices')||document.querySelector('.slides'))){const d=dayKey();state.seconds[d]=(state.seconds[d]||0)+1}
 const seq=[[0,4,7,11,9,7,4,2],[0,3,7,10,12,10,7,3],[7,9,4,2,0,2,7,4],[0,7,12,14,11,7,4,2]][region%4]
 tone(220*2**((seq[beat++%8]+region%7)/12),0,0)
 if(beat%4===1)tone(110*2**((region%7)/12),.04,0)
 tone(510+400*Math.random(),.15,1)
},1000)

upgrade();initTrial();updateArt();expand();login();save();home()
function refreshDay(){
 if(document.hidden)return
 const changed=!state.logins.includes(dayKey())
 login()
 if(tab===0&&(changed||lastHour!==date().slice(0,13)))home()
 else if(changed&&main.className==='map')study()
}
setInterval(refreshDay,30000)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshDay()})
