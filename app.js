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
const cash=()=>Math.min(120,Math.max(0,Math.floor((Date.now()-state.clock)/600000)))
const list=['ホーム','学習','水族館','ショップ','記録']
const btn=(s,act,c='row')=>'<button class="'+c+'" onclick="'+act+'">'+s+'</button>'
const num=i=>String(i+1).padStart(3,'0')
function show(body,t=1,cls='page'){
 tab=t;main.className=cls;main.innerHTML=body
 $('nav').innerHTML=list.map((v,i)=>btn('<i style="background-position:'+ [2.6,13.2,23,33.6,44.4][i]+'% 98.2%"></i>'+v,'go('+i+')',i===t?'active':'')).join('')
 scrollTo(0,0)
}
function page(title,html,t=1,caption='マネリウム　/　'+list[t]){show('<header><small>'+caption+'</small><h1>'+title+'</h1></header>'+html,t)}
function go(i){[home,study,tank,shop,log][i]()}
const animals=['🐠','🐡','🐢','🐙','🐬','🦀','🦑','🐳']
let lastHour
function home(){
 lastHour=date().slice(0,13)
 const h=+date().slice(11,13), n=state.theme|| (h<5?5:h<8?1:h<17?2:h<19?3:4)
 const [img,x,lx,sea,sky]=[null,[3,0,0,'#9ce1ff','#89d6ef'],[2,0,0,'#2acff3','#70edff'],[3,50,42.2,'#e199b7','#9574dc'],[2,100,73,'#031d46','#063466'],[3,100,84.4,'#031934','#0e3463']][n]
 let i=today();if(!lessons[i])i=Math.max(0,lessons.findIndex((_,j)=>!done(j)))
 const d=done(i),night=n>=4
 show(`<div style="--img:url(${img}.webp);--size:${img*100}cqw;--x:${x}%;--lx:${lx}%;--sea:${sea};--sky:${sky};--ink:${night?'white':'#071b43'};--paper:${night?'#052153':'white'}" class="home">
 <div class="hero"><div class="hud"><div class="logo" aria-label="マネリウム"></div><button class="gear" aria-label="設定" onclick="settings()">⚙</button><div class="wallet"><b>🪙 ${state.coins}</b><b>🐚 ${Math.floor(count()/5)}</b></div><div class="level">Lv.${1+Math.floor(count()/3)} <progress value="${count()%3}" max="3"></progress></div></div>
 ${state.owned.map(k=>'<span class="fish" style="top:'+(28+k%4*15)+'%;left:'+(3+Math.floor(k/4)*17)+'%">'+animals[k]+'</span>').join('')}
 <button class="booth" aria-label="入館料を受け取る" onclick="tank()"></button></div>
 <div><div class="ticket"><b>No.${num(i)}<br>/ 365</b><div>1月${i+1}日　${i===today()?'今日の授業':'1月の授業'}<strong>${lessons[i].title}${d?' ✓':''}</strong></div></div>
 ${btn(d?'学習済み ✓':'学習する ▶','lesson('+i+')',d?'primary mint':'primary')}</div></div>`,0,'')
}
function study(){
 page('授業を選ぶ',btn('苦手な問題を復習　'+state.mistakes.length+'問','review()','primary mint')+
 '<article>2027年　年間カリキュラム<br><small>1月の31授業を収録。2月以降は予定です。</small></article>'+
 yearPlan.map((s,m)=>'<details '+(m?'':'open')+'><summary>'+(m+1)+'月　'+s.split('｜')[0]+'</summary><p>'+s.split('｜')[1]+'</p>'+(m?'準備中':lessons.map((l,i)=>btn('<b>'+(i+1)+'日</b>'+l.title+(done(i)?' ✓':i>today()?'　予習':''),'lesson('+i+')')).join(''))+'</details>').join(''))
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
 '<small>計算例では税・手数料を除きます。実際の運用成果を保証するものではありません。</small>'+btn('5問に挑戦 ▶','start('+i+')','primary')+btn('授業一覧へ','study()','plain')+'<details><summary>関連資料</summary><a target="_blank" rel="noopener" href="'+src[1]+'">'+src[0]+'</a></details>',1,'1月'+(i+1)+'日　入場券 No.'+num(i))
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
 page(q[0],'<div id="choices">'+options.map((a,i)=>btn(a,'answer('+i+')')).join('')+btn('わからない','answer(4)','plain')+'</div><div id="feedback"></div>',1,(current<0?'苦手な問題':'理解度チェック')+'　'+(pos+1)+' / '+queue.length)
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
 let reward=''
 if(current>=0){
 if(!done(current)){state.coins+=30;reward='入場券 No.'+num(current)+' を獲得！<br>初回報酬　＋30コイン'}
 state.scores[current]=Math.max(state.scores[current]||0,score)
 }
 const day=date().slice(0,10);if(!state.days.includes(day))state.days.push(day);save()
 page(score+' / '+queue.length+' 問正解', (reward?'<article>'+reward+'</article>':'')+(state.mistakes.length?btn('苦手な問題を復習する','review()','primary'):'')+(current>=0&&current<30?btn('次の授業　'+lessons[current+1].title,'lesson('+(current+1)+')'):'')+btn('水槽へ戻る','home()'))
}
function tank(){
 page('入館受付','<article>🐧　入館料　'+cash()+' コイン<br><small>アプリを閉じていても10分ごとに1コイン。上限は120コインです。</small>'+btn('入館料を受け取る','collect()','primary')+'</article><h2>水槽の仲間　'+state.owned.length+' / 8</h2><article>'+ (state.owned.map(i=>animals[i]).join('　')||'ショップで仲間を迎えよう')+'</article>'+btn('ショップへ','shop()'),2)
}
function collect(){const c=cash();state.coins+=c;state.clock+=c===120?Date.now()-state.clock:c*600000;save();tank()}
function shop(){
 page('ショップ　🪙 '+state.coins,'<p>選んで迎えると30コイン。ガチャは未入手の仲間から同じ確率で1匹が来ます。</p>'+btn('ガチャを引く　20コイン','buy(-1)','primary')+animals.map((v,i)=>btn(v+'　'+['クマノミ','フグ','ウミガメ','タコ','イルカ','カニ','イカ','クジラ'][i]+'　'+(state.owned.includes(i)?'入手済み':'30コイン'),'buy('+i+')')).join(''),3)
}
function buy(i){
 const pool=animals.map((_,j)=>j).filter(j=>!state.owned.includes(j)),cost=i<0?20:30
 if(!pool.length||state.owned.includes(i))return
 if(state.coins<cost)return alert('授業や入館受付でコインを集めよう！')
 if(i<0)i=pool[Math.floor(Math.random()*pool.length)]
 state.owned.push(i);state.coins-=cost;save();page('新しい仲間！','<article style="text-align:center;font-size:72px">'+animals[i]+'</article>'+btn('水槽を見る','home()','primary'),3)
}
function log(){
 page('チケットアルバム','<article>学習日数　'+state.days.length+'日<br>集めた入場券　'+count()+' / 365枚<br>1月の最高点合計　'+Object.values(state.scores).reduce((a,b)=>a+b,0)+' / 155</article><h2>1月の入場券</h2><div class="grid">'+lessons.map((_,i)=>btn((i+1)+'日'+(done(i)?'<br>'+state.scores[i]+'/5':''),'lesson('+i+')',done(i)?'done':'')).join('')+'</div>'+btn('設定・バックアップ','settings()'),4)
}
function settings(){
 page('設定','<article>水槽の時間帯<select onchange="state.theme=+this.value;save();home()">'+names.map((x,i)=>'<option value="'+i+'" '+(state.theme===i?'selected':'')+'>'+x+'</option>').join('')+'</select>自動では日本時間の5・8・17・19・0時に切り替わります。</article><p>学習記録はこのブラウザ内に保存されます。データ消去や機種変更の前に保存してください。</p>'+btn('記録を書き出す','backup()')+'<article>記録を復元<input type="file" accept=".json" style="width:100%" onchange="restore(this.files[0])"></article>'+btn('戻る','home()'),4)
}
function backup(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'}));a.download='manerium-'+date().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
async function restore(file){
 if(!file)return
 try{
 const s=JSON.parse(await file.text()),valid=(n,max)=>Number.isSafeInteger(n)&&n>=0&&n<=max
 if(!valid(s.theme,5)||!valid(s.coins,1e8)||!valid(s.clock,Date.now()+600000)||!Array.isArray(s.days)||!s.days.every(d=>/^\d{4}-\d\d-\d\d$/.test(d))||!s.owned.every(i=>valid(i,7))||!s.mistakes.every(x=>typeof x==='string'&&/^(\d|[12]\d|30)-[0-4]$/.test(x))||Array.isArray(s.scores)||!Object.entries(s.scores).every(([k,v])=>String(+k)===k&&valid(+k,30)&&valid(v,5)))throw Error()
 if(confirm('現在の記録をバックアップの内容に置き換えますか？')){state=s;save();home()}
 }catch{alert('マネリウムのバックアップを確認してください。')}
}
save();home()
setInterval(()=>{if(tab===0&&!state.theme&&lastHour!==date().slice(0,13))home()},60000)
