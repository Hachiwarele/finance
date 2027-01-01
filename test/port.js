// One transparent line drawing for every time of day.
function wordmark(n){
 const night=n>=4,ink=night?'#97ffff':'#07234a',pink=night?'#ff81d2':'#ef4e73'
 const letters='M83 29 Q102 27 122 28 Q117 41 104 49 M94 39 Q104 47 110 56 M150 18 l6 4 M137 30 L168 29 Q154 44 134 49 M153 40 v18 M162 43 l10 6 M188 23 l1 17 M211 20 Q214 48 195 57 M229 29 L265 28 L264 42 Q260 54 239 58 M229 29 l1 10 M246 18 v9 M295 21 Q290 36 280 53 Q299 52 315 48 M307 37 l12 18'
 const bell='M12 45 C8 7 63 3 69 40 Q69 48 42 49 Q16 51 12 45 Z M24 50 q0 9 -9 12 M35 51 q0 12 -5 17 M45 51 q1 12 6 15 M55 49 q3 9 12 9'
 const flower='M39 24 C32 14 23 23 34 27 C23 34 35 40 40 30 C48 39 55 28 44 26 C53 17 40 16 39 24 Z'
 const line='M79 72 Q98 60 122 69 T170 69 T218 68 T266 66 Q293 72 320 61'
 const neon=(d,c)=>night?'<path stroke="'+c+'" stroke-width="9" d="'+d+'"/><path stroke="white" stroke-width="3.7" d="'+d+'"/>':'<path stroke="white" stroke-width="20" d="'+d+'"/><path stroke="'+c+'" stroke-width="10.7" d="'+d+'"/>'
 return '<svg class="marque '+(night?'lit':'')+'" viewBox="0 0 333 89" role="img" aria-label="マネリウム" fill="none" stroke-linecap="round" stroke-linejoin="round">'+neon(line,night?ink:pink)+neon(letters,night?pink:ink)+'<g stroke="'+ink+'">'+(!night?'<path stroke="white" stroke-width="15" d="'+bell+'"/>':'')+'<path d="'+bell+'" stroke-width="5" fill="'+(night?'none':'#edfdff')+'"/><path d="'+flower+'" stroke-width="4" stroke="'+pink+'"/><path d="M27 40v.3 M54 38v.3" stroke-width="5"/><path d="M38 41q3 3 6-.5" stroke-width="3"/></g></svg>'
}
function guest(j,lv){
 const coats=['#e84c4c','#138e97','#7553b3','#f29426','#3264bb']
 const child=j%3===1
 return '<svg aria-hidden="true" class="walker" viewBox="0 0 38 55" style="--pace:'+(19+j%4*2)+'s;--delay:-'+((j*7+4)%(19+j%4*2))+'s;bottom:'+(6-j%3*2)+'%;width:'+(child?8:10)+'%"><ellipse cx="19" cy="51" rx="17" ry="3" fill="#14203e40"/><g stroke="#152d47" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path class="step" d="M15 40v9h4" stroke-width="5"/><path class="step back" d="M24 40v9h4" stroke-width="5"/><path fill="'+coats[j%5]+'" d="M9 42l2-13q9-9 17 1l2 12Z"/><path fill="#fff" d="M12 31q8 5 16 0l-1-4H14Z"/><path d="M14 32l-1 7" stroke="#ffe3cb" stroke-width="5"/><ellipse cx="19" cy="18" rx="14" ry="13" fill="#ffdec2"/><path d="M6 21Q-1 4 17 3Q31 0 33 14L24 10Q20 16 12 16L10 22Z" fill="'+(j%2?'#324364':'#663f30')+'"/><path d="M20 18v1m9-1v1m-6 5q2 2 4 0"/>'+(j%2?'':'<path fill="#f9c94b" d="M4 13Q5 2 16 2Q29 1 32 12l5 1Q33 16 4 13Z"/>')+'</g></svg>'
}
function tasksView(){
 const d=todayData(),done=d.claimed.length+Number(dailyDone())
 const entries=[...missions(),['復習クイズ',+dailyDone(),1,'dailyQuiz()']]
 return '<section class="checklist"><div class="dayHead"><span>ログイン済み　'+icon(7)+' 2</span><b>'+done+' / 4</b></div>'+entries.map(([label,val,max,go],k)=>{
  const ok=k===3?dailyDone():d.claimed.includes(k)
  return btn('<i>'+(ok?'✓':'')+'</i><span>'+label+(k===3?' <small>3問正解</small>':'')+(!ok&&max>1?'<small>　'+val+'/'+max+'</small>':'')+'</span><b>'+(ok?'達成':icon(7)+(k===3?10:4))+'</b>',go,'taskLine'+(ok?' checked':''))
 }).join('')+'</section>'+studyDesk()+notebookLink()+monthBadge(dayKey().slice(0,7))+btn('学習マップへ','study()','plain')
}
function storeTabs(exchange){
 return '<div class="storeTabs">'+btn('カプセル','shop()',exchange?'':'here')+btn('交換所','exchangeShop()',exchange?'here':'')+'</div>'
}
function exchangeShop(){
 show('<div class="shopTop"><h1>海のショップ</h1><b>'+icon(8)+state.points+'</b></div>'+storeTabs(true)+'<div class="shelf">'+collection()+'</div>',3,'store')
}
function catchShelf(){
 return state.album.length?'<section class="latest"><h2>最近の出会い</h2><div>'+state.album.slice(0,5).map(i=>btn(animals[i], 'inspectPet('+i+')','newcomer')).join('')+'</div></section>':''
}
let petOrigin=0
const bookState=[[-1,0],[-1,0]]
function monthSummary(ym){
 const days=state.passed.filter(d=>d.startsWith(ym)).length
 return '<div class="totals">'+[['連続',streak()],['月内の合格',days],['累計',state.passed.length]].map(([s,n])=>'<div><small>'+s+'</small><b>'+n+'</b>日</div>').join('')+'</div>'
}
function petReturn(from){
 return btn('‹　'+['図鑑','交換所','ショップ','水族館'][from],['returnBook(1)','returnBook(0)','shop()','tank()'][from],'plain')
}

function returnBook(from){
 if(from)log(2);else exchangeShop()
 $('#book'+from).scrollIntoView({block:'start'})
}
