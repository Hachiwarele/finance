// Only save identifiers and answer indices. Question text stays in the course.
function validQuestion(id){
 if(typeof id!=='string'||!/^\d{1,3}-\d{1,3}$/.test(id))return false
 const [i,j]=id.split('-').map(Number)
 return i<365&&(j<(i<31?6:15)||!!labFor(id))
}
function validRun(a){
 return a&&Number.isInteger(a.i)&&a.i>=0&&a.i<365&&Array.isArray(a.ids)&&a.ids.length===5&&a.ids.every(validQuestion)&&Array.isArray(a.responses)&&a.responses.length<=5&&a.responses.every(i=>Number.isInteger(i)&&i>=0&&i<=4)&&Number.isInteger(a.at)&&a.at>=0&&a.at<5&&[a.at,a.at+1].includes(a.responses.length)
}
function pausedLesson(){
 const a=state.paused
 return validRun(a)&&!lockedLesson(a.i)?a:null
}
let responses=[]
function checkpoint(){
 if(current>=0)state.paused={i:current,ids:queue.slice(),at:pos,responses:responses.slice()}
}
function resumeLesson(){
 const a=pausedLesson()
 if(!a)return home()
 current=a.i;queue=a.ids.slice();region=zoneOf(current);pos=a.at
 responses=a.responses.slice();wrong=queue.filter((_,j)=>responses[j]>0)
 score=responses.filter(n=>n===0).length
 quiz()
 if(responses.length>pos){
  locked=true
  showAnswer(getQ(queue[pos]),responses[pos])
 }
}
function showAnswer(q,pick){
 const ok=pick===0
 $('#choices').innerHTML=ok?'':'<div class="chosen">選んだ答え　'+(pick===4?'わからない':q[pick+1])+'</div>'
 $('#feedback').innerHTML='<div role="status" class="note '+(ok?'':'bad')+'"><small>'+(ok?'正解！':'正解')+'</small><h2>'+q[1]+'</h2>'+q[5]+'</div>'+btn(pos===queue.length-1?'結果を見る':'次の問題　›','next()','primary')
 $('#feedback').scrollIntoView({block:'nearest'})
}
function trackQuiz(){
 const id=queue[pos]
 return '<div class="trackQuiz"><div>'+queue.map((_,j)=>'<i class="'+(j<responses.length?responses[j]===0?'hit':'miss':j===pos?'now':'')+'">'+(j<responses.length?responses[j]===0?'✓':'×':'')+'</i>').join('')+'</div>'+markButton(id)+'</div>'
}
function markButton(id){
 const active=state.marks?.includes(id)
 return '<button id="marker" aria-label="あとで解く" aria-pressed="'+!!active+'" onclick="toggleMark()" class="marker"><svg viewBox="0 0 24 26" stroke="currentColor" fill="'+(active?'currentColor':'none')+'" stroke-width="2" stroke-linejoin="round"><path d="M5 3H19V23L12 18L5 23Z"/></svg>'+(active?'保存済み':'あとで解く')+'</button>'
}
function toggleMark(){
 const id=queue[pos];state.marks??=[]
 if(state.marks.includes(id))state.marks=state.marks.filter(x=>x!==id)
 else state.marks.unshift(id)
 save();$('#marker').outerHTML=markButton(id)
}
function notebookLink(){
 const n=state.marks?.length||0
 return n?btn('あとで解く　'+n+'問　›','notebook()','notebookLink'):''
}
function notebook(p=0){
 const ids=state.marks||[],pages=Math.max(1,Math.ceil(ids.length/8))
 p=Math.max(0,Math.min(pages-1,p))
 const rows=ids.slice(p*8,p*8+8).map((id,j)=>{
  const i=+id.split('-')[0]
  return btn('<small>'+(labFor(id)?.title||'第'+(i+1)+'講　'+lessons[i].title)+'</small><br>'+getQ(id)[0],'drillMarks('+(p*8+j)+')','savedRow')
 }).join('')
 page('あとで解く',(ids.length?btn('おまかせ '+Math.min(5,ids.length)+'問','drillMarks()','primary'):'<p>問題の「あとで解く」でここに保存できます。</p>')+rows+(pages>1?'<div class="tabs">'+btn('‹','notebook('+(p-1)+')','tab')+(p+1)+' / '+pages+btn('›','notebook('+(p+1)+')','tab')+'</div>':'')+btn('学習マップへ','study()','plain'))
}
function drillMarks(j){
 const ids=state.marks||[]
 if(!ids.length)return notebook()
 queue=j===undefined?shuffled(ids).slice(0,5):[ids[j]]
 current=-12;begin()
}
function resumeLink(){
 const a=pausedLesson()
 return a?btn('第'+(a.i+1)+'講　'+(a.at+1)+'問目から再開　›','resumeLesson()','notebookLink'):''
}
function openLesson(i){
 return pausedLesson()?.i===i?resumeLesson():lesson(i)
}
function finishView(msg,actions,earned){
 const passed=current>=0&&score>=4
 const returnToMap=current>=0?'study('+zoneOf(current)+')':'study()'
 const headline=current>=0?(passed?score===5?'全問正解！':'合格！':'もう一歩'):'結果'
 const detail=queue.map((id,j)=>'<li><span class="'+(responses[j]===0?'hit':'miss')+'">'+(responses[j]===0?'✓':'×')+'</span><div>'+getQ(id)[0]+'<b>'+getQ(id)[1]+'</b></div></li>').join('')
 const retryButton=wrong.length?btn('間違えた'+wrong.length+'問を解き直す','retry()'):''
 const hero='<div class="finishBoard" style="'+seaStyle(current>=0?chapterOf(current):0)+'">'+animals[state.buddy>=0?state.buddy:20]+'<div><b>'+score+'<small> / '+queue.length+' 問</small></b><strong>'+msg+'</strong></div></div>'
 page(headline,hero+earned+actions+retryButton+'<details class="answerLog"><summary>今回の答え</summary><ul>'+detail+'</ul></details>'+btn('マップに戻る',returnToMap,'plain')+btn('ホームへ','home()','plain'),1,current>=0?'第'+(current+1)+'講　'+lessons[current].title:'')
}
