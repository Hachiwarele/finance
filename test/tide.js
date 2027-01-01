const stages=[0,7,31,100,180,270,365]
const parks=['海辺の分館','氷の海','海底遺跡','深海の神殿','夕波のテラス','星空の回廊','光のパレード']
const levelNow=()=>stages.filter(n=>count()>=n).length-1
function promenade(){
 const lv=levelNow(),n=count(),goal=stages[lv+1]
 const guests=Array.from({length:2+lv},(_,j)=>'<i style="--pace:'+(14+j%4*2)+'s;--delay:-'+(j*7+2)+'s;--coat:'+['#ec574d','#19bfae','#925fd2','#ffc635'][j%4]+';bottom:'+(j%3*3+3)+'%"><b></b></i>').join('')
 return '<div class="harbor lv'+lv+'" style="--view:'+Math.min(3,lv)%2*100+'% '+(lv>1?100:0)+'%"><div class="signpost">Lv.'+(lv+1)+'　'+visitors()+'人 / 日</div>'+guests+(lv>3?'<div class="lights">'+Array.from({length:lv*3},(_,j)=>'<em style="left:'+j*37%100+'%;top:'+j*17%66+'%;animation-delay:-'+j*.23+'s"></em>').join('')+'</div>':'')+(lv>=5?'<div class="parade">'+animals[20]+(lv===6?animals[188]+animals[190]:'')+'</div>':'')+'</div><div class="pier">'+(goal?'次は '+parks[lv+1]+'<strong>'+n+' / '+goal+' 講</strong><progress max="'+goal+'" value="'+n+'"></progress>':'全館オープン　365 / 365 講')+'</div>'
}
function milestone(old){
 const lv=levelNow()
 if(lv<=old)return ''
 tone(659);tone(830,.14);tone(988,.28)
 return btn('オープン！　'+parks[lv]+'　›','tank()','opening')
}
function tour(k,p){
 const all=state.tanks[k],fish=all.slice(p*8,p*8+8)
 if(!fish.length)return '<div class="emptySea">'+animals[20]+'<br>'+btn(state.owned.length?'仲間を選ぶ':'ショップへ',state.owned.length?'log(2)':'shop()','isle')+'</div>'
 return fish.map((i,j)=>{
  const bands=Math.ceil(fish.length/2),row=j%bands
  const size=Math.min(34,78/bands),dir=j>=bands
  const y=100*(row+.5)/bands+(fish.length>bands?(dir?1:-1)*Math.min(17,17/bands):0)
  return '<button class="roamer" style="--height:'+y+'%;--sz:'+size+'cqw;--period:'+(14+row)+'s;--phase:-'+(dir?8+row*.5:1)+'s" aria-label="'+species[i]+'" onclick="inspectPet('+i+')">'+petArt(i)+'</button>'
 }).join('')
}
function wave(){
 const a=document.querySelectorAll('.roamer')
 a.forEach((el,j)=>{
  const swim=el.getAnimations().find(a=>a.animationName==='cruise');swim?.pause()
  const jump=el.animate([{translate:'0 -50%'},{translate:'0 -62%',scale:'1.08'},{translate:'0 -50%'}],{duration:600,delay:90*j})
  jump.onfinish=()=>{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)swim?.play()}
 })
 tone(659);tone(988,.18)
}
const dueNow=()=>Object.keys(state.schedule).filter(id=>state.schedule[id].due<=Date.parse(dayKey())&&!state.mistakes.includes(id)).sort((a,b)=>state.schedule[a].due-state.schedule[b].due)
function difficulty(id){return (state.struggles?.[id]||0)}
function revisit(){
 queue=dueNow().slice(0,5)
 if(!queue.length)return challenge()
 current=-1;begin()
}
function studyDesk(){
 const due=dueNow().length,m=state.mistakes.length
 return '<div class="desk">'+(m?btn('苦手 '+m+'問','review()','revision'):'')+(due?btn('おさらい '+due+'問','revisit()','revision'):'')+'</div>'
}
function monthBadge(ym){
 const best=state.tests?.[ym]
 return btn('<span>'+ym.slice(5)+'月の実力テスト</span><b>'+(best===undefined?'10問　›':(best>=8?'合格　':'最高 ')+best+' / 10')+'</b>','monthly()','examTag')
}
function monthly(){
 const passed=lessons.map((_,i)=>i).filter(i=>done(i))
 const ids=shuffled(pool(passed.length?passed:[0]))
 const readings=labData.flatMap((a,k)=>a.chapter===0||passed.some(i=>chapterOf(i)===a.chapter)?a.qs.map((_,q)=>chapters[a.chapter]+'-'+(20+k*3+q)):[])
 const mix=[...new Set([...shuffled(readings).slice(0,3),...state.mistakes.slice(0,2),...ids,...shuffled(readings)])]
 queue=shuffled(mix.slice(0,10));current=-11;target=dayKey().slice(0,7);begin()
}
function gradeMonth(){
 state.tests??={}
 const old=state.tests[target]??-1
 state.tests[target]=Math.max(old,score)
 if(score<8)return 'あと'+(8-score)+'問で合格'
 if(old>=8)return '合格　最高 '+state.tests[target]+' / 10'
 state.points+=5
 return '今月の初合格！　交換ポイント ＋5'
}
function testReport(){
 const lines=[]
 for(const id of wrong){
  const i=+id.split('-')[0],a=labFor(id),title=a?.title||lessons[i].title
  if(lines.some(l=>l.includes(title)))continue
  lines.push(btn(title+'　›',a?'startLab('+labData.indexOf(a)+')':'lesson('+i+')'))
 }
 return lines.length?'<h2>もう一度見る</h2>'+lines.join(''):''
}
