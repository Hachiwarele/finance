function bindHandle(){
 const el=$('.handle'),crank=$('.crank')
 if(!el||el.disabled)return
 let start
 el.onpointerdown=e=>{
  if(start)return
  start=e;el.setPointerCapture(e.pointerId)
 }
 el.onpointermove=e=>{
  if(start?.pointerId!==e.pointerId)return
  crank.style.transform='rotate('+Math.min(285,Math.hypot(e.clientX-start.clientX,e.clientY-start.clientY)*5)+'deg)'
 }
 el.onpointercancel=()=>{start=null;crank.style.transform=''}
 el.onpointerup=e=>{
  if(start?.pointerId!==e.pointerId)return
  el.onpointercancel();draw(1)
 }
}
let haul=[]
function revealCatch(k=0,open=false){
 if(k>=haul.length){
  page('今回の出会い','<div class="catchgrid">'+haul.map(({i,tag})=>btn('<b>'+rarities[grades[i]]+'</b>'+animals[i]+'<small>'+species[i]+'<br>'+tag+'</small>','inspectPet('+i+')','prizeCard')).join('')+'</div>'+btn('水族館へ','tank()','primary mint')+btn('ショップへ','shop()'),3)
  return
 }
 const {i,tag}=haul[k],g=grades[i],rare=g>=3
 const content=open?'<div class="spotlight"><strong>'+rarities[g]+'　'+tag+'</strong>'+animals[i]+'<h2>'+species[i]+'</h2>'+btn(k+1<haul.length?'次へ':'一覧へ','revealCatch('+(k+1)+')','primary mint')+btn('この子を見る','inspectPet('+i+')','plain')+'</div>':btn('<span class="pearl"></span>タップで開ける','revealCatch('+k+',true)','openBall')
 show('<section class="prize rank'+g+'"><div class="unbox '+(rare&&open?'aurora':'')+'">'+(k+1)+' / '+haul.length+content+(haul.length>1?btn('スキップ','revealCatch(haul.length)','plain'):'')+'</div></section>',3,'store')
 if(open)for(let t=0;t<=g+1;t++)tone(470*2**(t/5),t*.115)
}
const newNames='桜のクマノミ 翡翠のスズメダイ 夕日カジキ 瑠璃イルカ 真珠ミズクラゲ 桜アザラシ 翡翠マンタ 金のタツノオトシゴ 瑠璃ハリセンボン 白ウミガメ 桃シャチ 緑イカ 茜ガニ 青ウミウシ 白ザメ 桃アンコウ 翡翠フグ 金エビ 瑠璃アシカ 白クマノミ 桜ダコ 翡翠ハタタテダイ 夕日ヒトデ 青メンダコ 白オウムガイ 桃マグロ 翡翠カサゴ 金ウツボ 青サケ 白ガニ 桜ペンギン 翡翠チンアナゴ 金ナポレオンフィッシュ 青タツノオトシゴ 白ミノカサゴ 桜エイ 翡翠ザメ 金エンゼル 青ヤドカリ 白エトピリカ 桜チョウチョウウオ 翡翠ウミガメ 夕日アカクラゲ 青カブトガニ 白カツオ 桜シャコ 翡翠アワビ 金クリオネ 青オニオコゼ 真珠シイラ 桃ホタテ 翡翠ハコフグ 夕日マンボウ 青ダコ 白クジラ 桃セイウチ 翡翠オウムガイ 金ダイオウイカ 青ロブスター 白タツノオトシゴ 桃カエルアンコウ 翡翠ヒトデ 金シュモクザメ 青ホタルイカ 白ラッコ 桜カラージェリー 翡翠トビウオ 金シーラカンス'.split(' ')
let originals
function updateArt(){
 originals??=[species.slice(),animals.slice()]
 state.legacy??=state.owned.filter(i=>i>=120)
 for(let j=0;j<80;j++){
  const i=j+120,old=state.legacy.includes(i)&&!state.care[i]?.modern
  species[i]=old?originals[0][i]:newNames[j]||originals[0][i]
  animals[i]=old?originals[1][i]:'<span role="img" aria-label="'+species[i]+'" class="pet" style="background-image:url(rare'+Math.floor(j/16)+'.webp);background-size:400% 400%;background-position:'+j%4*100/3+'% '+Math.floor(j%16/4)*100/3+'%"></span>'
 }
}
function changeArt(i){const c=state.care[i]??={};c.modern=!c.modern;updateArt();save();inspectPet(i)}
function motion(i){
 const h=+date().slice(11,13)
 return (state.theme===5||!state.theme&&h<5)?'sleeping':/クラゲ|タコ|イカ|ジェリー|メンダコ/.test(species[i])?'pulse':/カニ|エビ|ロブスター|ヤドカリ/.test(species[i])?'scuttle':'swim'
}
function greet(fed=false){
 const el=$('.portrait .petart')
 if(!el)return
 el.animate?.([{transform:'translateY(0)'},{transform:'translateY(-12%) rotate(-10deg)'},{transform:'translateY(0)'}],{duration:520})
 tone(fed?980:640)
 if(fed)$('.portrait').classList.add('fed')
}
const wings=['氷の海','海底遺跡','深海の神殿'],thresholds=[7,31,100]
function expand(){
 rooms.length=3
 for(const [j,name] of wings.entries()){
  if(count()>=thresholds[j]||state.tanks.length>3+j){rooms.push(name);state.tanks[3+j]??=[]}
 }
 state.income??={}
}
function reception(){
 const r=rooms.length-3,featured=state.owned.filter(i=>grades[i]>=2||evolved(i))
 return '<div class="lobby scenic" style="'+seaStyle([0,1,5,11][r])+'"><b>水族館 Lv.'+(r+1)+'<br>来場者 '+visitors()+'人 / 日</b>'+animals[18]+'</div>'+
 (r<3?'<small>あと'+(thresholds[r]-count())+'講で「'+wings[r]+'」開館</small>':'')+
 btn('入館料を受け取る　'+cash()+' / '+capacity(),'collect()','primary')+
 '<div class="wings">'+rooms.map((s,k)=>btn(s+'<br>'+state.tanks[k].length+'種','room('+k+')','wing w'+k)).join('')+'</div>'+
 (featured.length?btn('特別展　光る海の仲間たち　›','exhibition()'):'')+
 crew()+'<details><summary>入館料の記録</summary>'+Array.from({length:7},(_,k)=>'<div>'+dayAt(k).slice(5)+'　'+(state.income[dayAt(k)]||0)+' コイン</div>').join('')+'</details>'
}
function exhibition(){
 page('光る海の仲間たち','<div class="catchgrid">'+state.owned.filter(i=>grades[i]>=2||evolved(i)).map(i=>btn(animals[i]+'<br>'+species[i],'inspectPet('+i+')','prizeCard')).join('')+'</div>'+btn('水族館へ','tank()'),2,'進化・SR以上')
}
function chestArt(k,open){
 const fill=['#f28253','#12a6ac','#5676d5','#a26ccc'][k%4]
 return '<svg aria-hidden="true" width="32" height="28" viewBox="0 0 44 40" style="vertical-align:middle;margin-right:4px" stroke="#0e3851" stroke-width="2.6" fill="'+fill+'"><path d="M4 17v-5q0-8 8-8h20q8 0 8 8v5Z" transform="'+(open?'rotate(-9 4 17)':'')+'"/><path d="M4 17h36v18H4Z"/><path fill="#ffdf80" d="M2 16h40v5H2zM17 14h10v12H17Z"/><circle fill="#123459" r="1" cx="22" cy="20"/></svg>'
}
function crew(){
 const level=rooms.length-3
 return '<details><summary>ペンギンスタッフ　'+(level+1)+' / 4</summary>'+['受付','飼育','案内','展示'].map((s,j)=>'<div class="staff">'+animals[18]+s+'係　'+(level>=j?'来場者 ＋'+(j*3+1)+'人':thresholds[j-1]+'講で参加')+'</div>').join('')+'</details>'
}
