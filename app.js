const $=x=>document.querySelector(x), main=$('main'), key='manerium.v1'
const fresh=()=>({scores:{},mistakes:[],days:[],coins:0,owned:[],theme:0,clock:Date.now()})
let state=fresh(),tab=0,temporary=false
try{state=JSON.parse(localStorage.getItem(key)||'null')||state}catch{temporary=true}
function save(){
 try{if(!temporary)localStorage.setItem(key,JSON.stringify(state))}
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
const count=()=>Object.keys(state.scores).length
const done=i=>i in state.scores
const dayKey=()=>date().slice(0,10)
const dayAt=n=>new Date(Date.parse(dayKey())-864e5*n).toISOString().slice(0,10)
const nextLesson=()=>lessons.findIndex((_,i)=>!done(i))
const dailyDone=()=>state.tasks.includes(dayKey())
const thresholds=[0,7,14,21,28,35]
const limit=i=>thresholds[Math.floor(i/4)]
const available=i=>state.owned.includes(i)||state.days.length>=limit(i)
const poolNow=()=>species.map((_,i)=>i).filter(i=>available(i)&&!state.owned.includes(i))
const drawCost=()=>state.owned.length?60:20
const cash=()=>Math.min(4,Math.max(0,Math.floor((Date.now()-state.clock)/21600000)))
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
function streak(){
 let k=0
 while(state.logins.includes(dayAt(k)))k++
 return k
}
function dailyBar(){
 return '<div class="dailybar">'+btn('ログイン ✓　'+streak()+'日連続','log()')+btn('今日の課題　'+(dailyDone()?'達成 ✓':'5問 ▶'),'challenge()')+'</div>'
}
let challengeDay
function challenge(){
 login()
 page('今日の課題','<article><b>'+dayKey()+'</b><p>ログイン済み　＋2コイン</p>学んだ範囲から5問。3問正解で達成！ 授業の進み具合とは別に、毎日0時に新しい課題になります。<p class="note">'+(dailyDone()?'達成済み ✓　今日の報酬は受取済み':'初回達成で＋6コイン。何度でも挑戦できます。')+'</p></article>'+btn(dailyDone()?'もう一度練習':'課題に挑戦する','dailyQuiz()','primary')+btn('学習マップへ','study()'))
}
function dailyQuiz(){
 current=-2;challengeDay=dayKey()
 const ids=lessons.flatMap((l,i)=>done(i)||(!count()&&i===0)?l.qs.map((q,j)=>i+'-'+j):[])
 let seed=Date.parse(challengeDay)/864e5
 for(let i=ids.length-1;i>0;i--){seed=(seed*16807)%2147483647;const j=seed%(i+1);[ids[i],ids[j]]=[ids[j],ids[i]]}
 queue=ids.slice(0,5);begin()
}
const list=['ホーム','学習','水族館','ショップ','記録']
const btn=(s,act,c='row')=>'<button class="'+c+'" onclick="'+act+'">'+s+'</button>'
const num=i=>String(i+1).padStart(3,'0')
function show(body,t=1,cls='page'){
 tab=t;main.className=cls;main.innerHTML=body
 $('nav').innerHTML=list.map((v,i)=>btn(icon(i)+v,'go('+i+')',i===t?'active':'')).join('')
 scrollTo(0,0)
}
function page(title,html,t=1,caption='マネリウム　/　'+list[t]){show('<header><small>'+caption+'</small><h1>'+title+'</h1></header>'+html,t)}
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
// Original wordmark area only. The level and settings controls remain live.
function wordmark(n){
 const [file,x,w,h]=[null,[3,0,281,104],[2,0,403,149],[3,512,281,104],[2,627,409,148],[3,1024,292,102]][n]
 const size=file===3?1536:1254
 return `<svg class="sign" viewBox="${x} 0 ${w} ${h}" role="img" aria-label="マネリウム" overflow="hidden"><image href="${file}.webp" width="${size}" height="${file===3?1024:1254}"/></svg>`
}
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
function turnHandle(){
 const stage=$('.machine')
 if(!stage||stage.classList.contains('turning'))return
 stage.classList.add('turning')
 $('.draw').disabled=true
 setTimeout(()=>{if(stage.isConnected)buy(-1)},480)
}

let lastHour
function home(){
 lastHour=date().slice(0,13)
 const h=+date().slice(11,13), n=state.theme|| (h<5?5:h<8?1:h<17?2:h<19?3:4)
 const [img,x,lx,sea,sky]=[null,[3,0,0,'#9ce1ff','#89d6ef'],[2,0,0,'#2acff3','#70edff'],[3,50,42.2,'#e199b7','#9574dc'],[2,100,73,'#031d46','#063466'],[3,100,84.4,'#031934','#0e3463']][n]
 login()
 const id=nextLesson(),d=id<0,i=d?lessons.length-1:id,night=n>=4
 show(`<div style="--img:url(${img}.webp);--size:${img*100}cqw;--x:${x}%;--lx:${lx}%;--sea:${sea};--sky:${sky};--ink:${night?'white':'#071b43'};--paper:${night?'#052153':'white'}" class="home tone${n}">
 <div class="hud">${wordmark(n)}<button class="gear" aria-label="設定" onclick="settings()">${icon(6)}</button><div class="wallet"><b>${icon(7)} ${state.coins}</b><b>${icon(8)} ${Math.floor(count()/5)}</b></div><div class="level">Lv.${1+Math.floor(count()/3)} <progress value="${count()%3}" max="3"></progress></div></div><div class="hero">
 ${state.owned.slice(-6).map((k,p)=>'<span class="fish" style="top:'+(6+p%4*21)+'%;left:'+(3+Math.floor(p/4)*17)+'%">'+animals[k]+'</span>').join('')}
 <button class="booth" aria-label="入館料を受け取る" onclick="tank()"></button></div>
 <div>${dailyBar()}<div class="ticket"><b>No.${num(i)}<br>/ ${lessons.length}</b><div>第1章　${d?'修了':'第'+(i+1)+'講'}<strong>${d?'お金の基礎をクリア！':lessons[i].title}</strong></div></div>
 ${btn(d?'復習する':count()?'続きから ▶':'学習する ▶',d?'study()':'lesson('+i+')',d?'primary mint':'primary')}</div></div>`,0,'')
}
const units=['お金が増える仕組み','暮らしの予算','物価と為替','資産配分と株価','値下がりと配当','企業の利益','海辺の水族館・修了試験']
function study(unit=Math.floor(Math.max(0,nextLesson())/5)){
 login()
 const startAt=unit*5,chunk=lessons.slice(startAt,startAt+5),nextId=nextLesson()
 const nodes=chunk.map((l,j)=>{
 const i=startAt+j,x=[50,32,26,39,55][j],y=43+j*87
 return '<button aria-label="第'+(i+1)+'講 '+l.title+'" class="stop '+(done(i)?'passed':nextId===i?'focus':'')+'" onclick="lesson('+i+')" style="left:'+x+'%;top:'+y+'px"><span>'+(done(i)?'✓':i===30?'★':i+1)+'</span><small>'+ (nextId===i?'次はここ':done(i)?state.scores[i]+' / 5':'第'+(i+1)+'講')+'</small></button>'
 }).join('')
 const path=chunk.length===1?'':'<svg class="route" viewBox="0 0 100 435" preserveAspectRatio="none" aria-hidden="true"><path d="M50 43 C43 94 26 123 26 217 S49 344 55 391" vector-effect="non-scaling-stroke" fill="none" stroke="#83c6d8" stroke-dasharray="3 11" stroke-width="5" stroke-linecap="round"/></svg>'
 show(dailyBar()+'<div class="unit"><small>第1章　お金の基礎　・　'+count()+' / '+lessons.length+' コマ</small><div>'+btn('‹','study('+Math.max(unit-1,0)+')')+'<select aria-label="ユニットを選ぶ" onchange="study(+this.value)">'+units.map((s,k)=>'<option value="'+k+'" '+(k===unit?'selected':'')+'>ユニット '+(k+1)+'　'+s+'</option>').join('')+'</select>'+btn('›','study('+Math.min(unit+1,6)+')')+'</div></div><div class="seaPath" style="height:'+87*chunk.length+'px">'+path+(chunk.length>1?'<div class="guide">'+animals[[2,0,4,7,3,5][unit]]+'</div>':'')+nodes+'</div><div class="dock">'+
 (nextId>=0?btn('続きから　'+lessons[nextId].title,'lesson('+nextId+')','primary'):'<h2>第1章を修了しました！</h2>')+
 (unit<6?btn('次のユニットへ　›','study('+(unit+1)+')','plain'):'')+
 btn('苦手な問題を復習　'+state.mistakes.length+'問','review()','row')+
 '<details><summary>このユニットの授業</summary>'+chunk.map((l,j)=>btn((startAt+j+1)+'　'+l.title,'lesson('+(startAt+j)+')')).join('')+'</details><details><summary>全12章の予定</summary>'+yearPlan.map((s,k)=>'<p>第'+(k+1)+'章　'+s+(k?'（準備中）':'')+'</p>').join('')+'</details></div>',1,'map')
}
const yen=n=>Math.round(n).toLocaleString('ja-JP')+'円'
function sim(){
 const a=+$('#rate').value,b=+$('#years').value,p=1e6*(1+a*b/100),c=1e6*(1+a/100)**b
 $('#r').textContent=a+'%';$('#y').textContent=b+'年'
 $('#chart').innerHTML='単利　'+yen(p)+'<div class="bar" style="width:'+100*p/c+'%"></div>複利　'+yen(c)+'<div class="bar" style="background:#ed4965"></div>差額　'+yen(c-p)
}
function lesson(i){
 const l=lessons[i],src=sources[l.ref]
 page(l.title,'<article>'+l.story+'</article><div class="note">'+l.key+'</div>'+
 (i===0?'<article><h2>100万円を預けて比べよう</h2>年利 <b id="r"></b><input aria-label="年利" id="rate" type="range" min="0" max="10" value="5" oninput="sim()">期間 <b id="y"></b><input aria-label="年数" id="years" type="range" min="1" max="30" value="2" oninput="sim()"><div id="chart"></div><small>年1回複利。年利一定の仮定で円単位に丸めています。</small></article>':'')+
 '<small>計算例では税・手数料を除きます。実際の運用成果を保証するものではありません。</small>'+btn('5問に挑戦 ▶','start('+i+')','primary')+btn('学習マップへ','study()','plain')+'<details><summary>関連資料</summary><a target="_blank" rel="noopener" href="'+src[1]+'">'+src[0]+'</a></details>',1,'第1章　第'+(i+1)+'講　入場券 No.'+num(i))
 if(!i)sim()
}
let queue,pos,score,current,options,locked
function start(i){current=i;queue=lessons[i].qs.map((_,j)=>i+'-'+j);begin()}
function review(){if(!state.mistakes.length)return page('復習は完了！','間違えた問題と「わからない」を選んだ問題がここに入ります。'+btn('授業に戻る','study()'));current=-1;queue=state.mistakes.slice(0,5);begin()}
function begin(){pos=score=0;quiz()}
function getQ(id){
 const [i,j]=id.split('-').map(Number),q=lessons[i].qs[j]
 if(q.length===6)return q
 const [,v,u]=q[1].match(/^(-?[\d.]+)(.*)$/),n=Number(v),step=Math.abs(n)>=100?10:Math.abs(n)>=1?1:0.1
 const alt=[...new Set([n*2,n/2,n+step,n+2*step,n+3*step,n+4*step].map(a=>+a.toFixed(2)).filter(a=>a!==n&&(!Number.isInteger(n)||Number.isInteger(a))))].slice(0,3)
 return [q[0],q[1],...alt.map(a=>a+u),q[2]+' ＝ '+q[1]]
}
function quiz(){
 locked=false;const q=getQ(queue[pos]);options=q.slice(1,5)
 for(let i=3;i;i--){let j=Math.floor(Math.random()*(i+1));[options[i],options[j]]=[options[j],options[i]]}
 page(q[0],'<div id="choices">'+options.map((a,i)=>btn(a,'answer('+i+')')).join('')+btn('わからない','answer(4)','plain')+'</div><div id="feedback"></div>',1,(current===-2?'今日の課題':current<0?'苦手な問題':'理解度チェック')+'　'+(pos+1)+' / '+queue.length)
}
function answer(i){
 if(locked)return;locked=true
 const id=queue[pos],q=getQ(id),ok=options[i]===q[1]
 state.mistakes=state.mistakes.filter(x=>x!==id)
 if(ok)score++;else state.mistakes.push(id)
 save()
 $('#choices').innerHTML='<article>あなたの答え　'+(options[i]||'わからない')+'</article>'
 $('#feedback').innerHTML='<div class="note '+(ok?'':'bad')+'"><h2>'+(ok?'正解！':'正解は '+q[1])+'</h2>'+q[5]+'</div>'+btn(pos+1===queue.length?'結果を見る':'次の問題 ▶','next()','primary')
}
function next(){
 if(!locked)return;locked=false;if(++pos<queue.length)return quiz()
 login()
 let reward=''
 const day=dayKey()
 if(current>=0){
  if(!done(current)){state.coins+=12;reward='入場券 No.'+num(current)+' を獲得！<br>初回報酬　＋12コイン'}
  state.scores[current]=Math.max(state.scores[current]||0,score)
  state.history[day]=(state.history[day]||0)+1
 }else if(current===-2){
  if(challengeDay!==day)reward='日付が変わりました。新しい課題に挑戦できます。'
  else if(dailyDone())reward='今日の課題は達成済みです。'
  else if(score>=3){state.tasks.push(day);state.coins+=6;reward='今日の課題を達成！　＋6コイン'}
  else reward='3問正解で達成。もう一度挑戦しよう！'
 }
 if(!state.days.includes(day)){
  state.days.push(day)
  if(thresholds.includes(state.days.length))reward+='<br>ガチャに新しい仲間が登場！'
 }
 save()
 const id=nextLesson()
 page(score+' / '+queue.length+' 問正解',(reward?'<article>'+reward+'</article>':'')+
 (current===-2&&!dailyDone()?btn('課題に再挑戦','challenge()','primary'):'')+
 (id>=0?btn('次の授業　'+lessons[id].title,'lesson('+id+')','primary'):'')+
 (current!==-2&&!dailyDone()?btn('今日の課題に挑戦','challenge()'):'')+
 (state.mistakes.length?btn('苦手な問題を復習する','review()'):'')+btn('学習マップへ','study()')+btn('水槽へ戻る','home()'))
}
function tank(){
 page('入館受付','<article>🐧　入館料　'+cash()+' コイン<br><small>アプリを閉じていても6時間ごとに1コイン。上限は4コインです。</small>'+btn('入館料を受け取る','collect()','primary')+'</article><h2>水槽の仲間　'+state.owned.length+' / 24</h2><article>'+ (state.owned.map(i=>animals[i]).join('　')||'ショップで仲間を迎えよう')+'</article>'+btn('ショップへ','shop()'),2)
}
function collect(){const c=cash();state.coins+=c;state.clock+=c===4?Date.now()-state.clock:c*21600000;save();tank()}
function shop(){
 const remaining=poolNow().length,cost=drawCost(),nextUnlock=thresholds.find(n=>n>state.days.length)
 const action=!remaining?(state.owned.length===24?'<h2>全24種類、そろったよ！</h2>':'<b>次の仲間まであと'+(nextUnlock-state.days.length)+'学習日</b>'):state.coins>=cost?
 btn('ガチャを回す　'+icon(7)+' '+cost,'turnHandle()','primary draw'):
 '<p>あと'+(cost-state.coins)+'コインで1回まわせるよ</p>'+btn(cash()?'入館料を受け取る':'授業でコインを集める',cash()?'tank()':'study()','primary draw')
 show('<div class="shopTop"><h1>水族館のガチャ</h1><b>'+icon(7)+state.coins+'</b></div><div class="machine" role="img" aria-label="水族館のカプセルマシン">'+dispenser()+'</div><div class="counter">'+action+
 (remaining?'<small>1回'+cost+'コイン ・ 対象の未入手'+remaining+'種から均等に抽選</small>':'')+'</div><details><summary>収集ルール　累計 '+state.days.length+' 学習日</summary>最初の4種に加え、累計7・14・21・28・35学習日で各4種が登場。授業、苦手復習、今日の課題のどれかを最後まで解いた日が対象です。休んでも減りません。仲間が0匹ならガチャ20コイン、以降60コイン。指名は90コイン。</details>'+
 '<div class="shelf"><h2>海のなかま <small>'+state.owned.length+' / 24</small></h2><div class="pets">'+animals.map((art,i)=>{
 const owned=state.owned.includes(i)
 return '<button '+(!available(i)?'class="sealed" onclick="inspectPet('+i+')"':owned?'disabled':'onclick="inspectPet('+i+')"')+'>'+'<em>No. '+String(i+1).padStart(2,'0')+'</em>'+art.replace('role="img"','aria-hidden="true"')+species[i]+'<small>'+(owned?'お迎え済み':!available(i)?limit(i)+'学習日':icon(7)+' 90')+'</small></button>'
 }).join('')+'</div></div>',3,'store')
}
function inspectPet(i){
 page(species[i],'<div class="portrait">'+animals[i]+'</div>'+(!available(i)?'<p>あと'+(limit(i)-state.days.length)+'日学習すると登場します。</p>':state.coins>=90?btn('90コインでお迎えする','buy('+i+')','primary'):'<p>あと'+(90-state.coins)+'コイン必要です。</p>')+btn('ショップに戻る','shop()'),3)
}
function buy(i){
 const pool=poolNow(),random=i<0,cost=random?drawCost():90
 if(!pool.length||(!random&&!pool.includes(i))||state.coins<cost)return
 if(random)i=pool[Math.floor(Math.random()*pool.length)]
 state.owned.push(i);state.coins-=cost;save()
 show('<section class="prize '+(random?'roll':'')+'"><div class="capsule"></div><div class="reveal"><p>新しい仲間がやってきた！</p><div class="portrait">'+animals[i]+'</div><h1>'+species[i]+'</h1>'+btn('水槽で会う','home()','primary mint')+btn('ショップに戻る','shop()','plain')+'</div></section>',3,'store')
}
function log(){
 login()
 const dates=Array.from({length:7},(_,i)=>dayAt(6-i))
 page('学習の記録','<article>ログイン　'+streak()+'日連続（累計'+state.logins.length+'日）<br>学習日数　'+state.days.length+'日<br>今日の授業　'+(state.history[dayKey()]||0)+'コマ<br>今日の課題　'+(dailyDone()?'達成 ✓':'未達成')+'</article><h2>直近7日間</h2><table><thead><tr><th>日付</th><th>ログイン</th><th>学習</th><th>課題達成</th></tr></thead><tbody>'+dates.map(d=>'<tr><td>'+d.slice(5).replace('-','/')+'</td>'+[state.logins,state.days,state.tasks].map(l=>'<td>'+(l.includes(d)?'✓':'—')+'</td>').join('')+'</tr>').join('')+'</tbody></table><small>毎日ログインで＋2、課題達成で＋6、各授業の初回完了で＋12コイン。日本時間の0時に日付が変わります。</small>'+btn('今日の課題','challenge()')+'<h2>第1章の入場券　'+count()+' / '+lessons.length+'</h2><div class="grid">'+lessons.map((_,i)=>btn((i+1)+'講'+(done(i)?'<br>'+state.scores[i]+'/5':''),'lesson('+i+')',done(i)?'done':'')).join('')+'</div>'+btn('設定・バックアップ','settings()'),4)
}
function settings(){
 page('設定','<article>水槽の時間帯<select onchange="state.theme=+this.value;save();home()">'+names.map((x,i)=>'<option value="'+i+'" '+(state.theme===i?'selected':'')+'>'+x+'</option>').join('')+'</select>自動では日本時間の5・8・17・19・0時に切り替わります。</article><p>学習記録はこのブラウザ内に保存されます。データ消去や機種変更の前に保存してください。</p>'+btn('記録を書き出す','backup()')+'<article>記録を復元<input type="file" accept=".json" style="width:100%" onchange="restore(this.files[0])"></article>'+btn('戻る','home()'),4)
}
function backup(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'}));a.download='manerium-'+date().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
async function restore(file){
 if(!file)return
 try{
 const s=JSON.parse(await file.text()),valid=(n,max)=>Number.isSafeInteger(n)&&n>=0&&n<=max
 if(!valid(s.theme,5)||!valid(s.coins,1e8)||!valid(s.clock,Date.now()+600000)||!Array.isArray(s.days)||!s.days.every(d=>/^\d{4}-\d\d-\d\d$/.test(d))||!s.owned.every(i=>valid(i,23))||!s.mistakes.every(x=>typeof x==='string'&&/^(\d|[12]\d|30)-[0-4]$/.test(x))||Array.isArray(s.scores)||!Object.entries(s.scores).every(([k,v])=>String(+k)===k&&valid(+k,30)&&valid(v,5)))throw Error()
 if(new Set(s.owned).size!==s.owned.length||!Array.isArray(s.owned)||!Array.isArray(s.mistakes))throw Error()
 if(s.logins!==undefined&&(![s.tasks,s.logins].every(a=>Array.isArray(a)&&a.every(d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)))||!s.history||!Object.values(s.history).every(n=>valid(n,1e6))))throw Error()
 if(confirm('現在の記録をバックアップの内容に置き換えますか？')){state=s;upgrade();login();save();home()}
 }catch{alert('マネリウムのバックアップを確認してください。')}
}
upgrade();login();save();home()
function refreshDay(){
 if(document.hidden)return
 const changed=!state.logins.includes(dayKey())
 login()
 if(tab===0&&(changed||lastHour!==date().slice(0,13)))home()
 else if(changed&&main.className==='map')study()
}
setInterval(refreshDay,30000)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshDay()})
