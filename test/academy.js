const chapters=[0,31,61,91,121,151,181,211,241,271,301,331,365]
const chapterOf=i=>chapters.findLastIndex(n=>n<=i)
const topicName=k=>yearPlan[k].split('｜')[0]
const starts=Array.from({length:7},(_,j)=>j*5).concat(Array.from({length:67},(_,j)=>31+j*5))
const zoneOf=i=>starts.findLastIndex(n=>n<=i)
const lastOf=i=>chapters.includes(i+1)
const references=[
'https://www.jpx.co.jp/equities/trading/domestic/04.html',sources[2][1],'https://www.jpx.co.jp/glossary/', 'https://www.jpx.co.jp/glossary/', 'https://www.jpx.co.jp/glossary/', 'https://www.boj.or.jp/about/education/oshiete/seisaku/b28.htm','https://www.jpx.co.jp/faq/listed_product.html','https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/','https://www.nenkin.go.jp/', 'https://www.jpx.co.jp/glossary/',fsa[1]]
const phases=['基本','逆算','比較','検証','応用']
function materialize(raw,k,p){
 const [title,expr,key,inputs]=raw.split('|'),[a0,b0]=inputs.split(',').map(Number)
 const [a,b,c]=expr.split(/[+*%/=\-]/),op=expr[a.length],symbol={'+':'＋','-':'−','*':'×','/':'÷','%':'÷'}[op]
 const unit=v=>v.match(/(?:万ドル|万株|万口|万円|ポイント|か月|円|株|倍|％|個|口|人)$/)[0],name=v=>v.slice(0,-unit(v).length)
 const [A,B,C]=[a,b,c].map(name),f=x=>Number(x.toFixed(3)).toLocaleString('ja-JP')
 const calc=(x,y)=>({'+':x+y,'-':x-y,'*':x*y,'/':x/y,'%':100*x/y})[op]
 const result=(x,y)=>f(x)+symbol+f(y)+(op==='%'?' × 100':'')+' ＝ '+f(calc(x,y))+unit(c)
 const formula=A+' '+symbol+' '+B+(op==='%'?' × 100':'')+' ＝ '+C
 const qty=(label,x)=>name(label)+' '+f(x)+unit(label)
 function build(j){
 const step=delta,x=a0+step*(p*15+j),y=b0,z=calc(x,y),x2=x+step*2,z2=calc(x2,y)
 const pair=qty(a,x)+'、'+qty(b,y),why=result(x,y)
 function numQ(q,v,label,ex){
 const format=n=>f(n)+unit(label)
 const inc=Math.max(.01,Math.round(Math.abs(v)*.1*100)/100)
 const wrong=[v+inc,v-inc,v+2*inc,v+3*inc,v+4*inc].filter(t=>t>=0).map(format)
 return [q+(Math.abs(v-Number(v.toFixed(3)))>1e-8?'（小数第4位を四捨五入）':''),format(v),...wrong.slice(0,3),ex]
 }
 const kind=(p+Math.floor(j/3))%5
 if(j===((5-p)%5)*3+1 && p<5){
 const terms=cases.slice(Math.floor(k/6)*6,Math.floor(k/6)*6+6).map(r=>r.split('|')[0]).filter(t=>t!==title)
 return ['この説明に合うテーマは？　'+key.split('。')[0]+'。',title,...[0,1,2].map(d=>terms[(d+p)%5]),key]
 }
 if(kind===0)return numQ(pair+'。'+C+'は？',z,c,why)
 if(kind===1)return numQ(qty(b,y)+'、'+qty(c,z)+'。'+A+'は？',x,a,formula+'。'+why)
 if(kind===2)return numQ(pair+'。'+A+'だけが'+f(x2)+unit(a)+'になると、変更後の'+C+'は？',z2,c,result(x2,y))
 if(kind===3)return numQ(pair+'。報告した'+C+'は'+f(z2)+unit(c)+'。正しい計算値よりいくら大きい？',z2-z,c,why+'。差は '+f(z2-z)+unit(c))
 return numQ(qty(b,y)+'は共通。'+A+'が'+f(x)+unit(a)+'と'+f(x2)+unit(a)+'の2例で、'+C+'の平均は？',(z+z2)/2,c,why+'、'+result(x2,y)+'。合計を2で割る。')
 }
 let url=references[Math.floor(k/6)]
 if(k===44)url='https://www.fsa.go.jp/policy/nisa2/know/'
 if(k===46)url='https://www.nta.go.jp/taxes/shiraberu/shinkoku/tokushu/keisubetsu/furusato.htm'
 if(k===45)url='https://www.ideco-koushiki.jp/'
 const ref=sources.push([title,url])-1
 const delta=({2:5,10:10,14:3,21:2,25:3,28:50,48:5000,37:2,39:100,40:100,45:100,49:.5,59:5,3:1,7:12,17:1,23:10,26:1,27:1,30:.05,31:.05,34:3,35:.05,36:1,38:.05,41:100,46:100,52:3,62:4,54:.05,57:5,58:2,60:2.8,63:3,64:3})[k]||Math.max(1,Math.round(a0*.02)),x=a0+delta*p*15
 return {title:title+'・'+phases[p],story:key,key:formula,ref,chart:[qty(a,x),symbol,qty(b,b0),qty(c,calc(x,b0))],qs:Array.from({length:15},(_,j)=>build(j)),tip:key.split('。')[0]+'。'}
}
for(let h=0;h<11;h++)for(let p=0;p<5;p++)for(let j=0;j<6;j++){
 const k=h*6+j
 lessons.push(materialize(cases[k],k,p))
}
for(const [j,idx] of [[0,[12,13,14,15,16]],[1,[6,7,8,9,10]],[2,[24,25,26,27,28]],[3,[60,61,62,63,64]]]){
 const group=idx.map(k=>materialize(cases[k],k,5))
 lessons.push({...group[0],title:['決算の総点検','株価の総点検','配当の総点検','卒業試験'][j],story:group.map(l=>l.title.split('・')[0]).join('・')+'の5分野を組み合わせて解いてみよう。',key:group.map(l=>l.key).join('<br>'),qs:Array.from({length:15},(_,k)=>group[k%5].qs[k])})
}
function diagram(l){
 if(!l.chart){
 const q=l.qs[1]
 return '<div class="formula recap"><span>'+q[0]+'</span><strong>→ '+q[1]+'</strong></div>'
 }
 const [a,s,b,c]=l.chart
 return '<div class="formula"><span>'+a+'</span>'+s+'<span>'+b+'</span><strong>'+ (l.key.split('<br>')[0].includes('× 100')?'× 100 ':'')+'→ '+c+'</strong></div>'
}
const seas='はじまりの浅瀬 サンゴ礁の楽園 海藻の迷宮 沈没船 海底洞窟 真珠の王国 荒れる大海原 氷の海 海底遺跡 海底火山 発光生物の深海 深海の神殿'.split(' ')
function chooseChapter(){page('航海図',yearPlan.map((s,k)=>{
 const n=lessons.slice(chapters[k],chapters[k+1]).filter((l,i)=>done(chapters[k]+i)).length
 return btn('<small>'+seas[k]+'　'+n+' / '+(chapters[k+1]-chapters[k])+'</small><br>'+ (k+1)+'　'+topicName(k)+'　›<div class="bar" style="width:'+100*n/(chapters[k+1]-chapters[k])+'%"></div>','study('+zoneOf(chapters[k])+')')
}).join('')+btn('現在地','study()','primary'))}
function study(unit=zoneOf(Math.max(0,nextLesson()))){
 region=Math.min(starts.length-1,Math.max(0,unit))
 const first=starts[region],end=starts[region+1]||365,chapter=chapterOf(first),part=region-zoneOf(chapters[chapter]),id=nextLesson()
 const chunk=lessons.slice(first,end),cleared=chunk.filter((_,j)=>done(first+j)).length
 const steps=chunk.map((l,j)=>{
 const i=first+j,x=[49,30,37,65,55][j],boss=lastOf(i)
 const label=done(i)?stars(i):boss?'ボス戦':i===id?'次はここ':isLocked(i)?'未解放':'挑戦'
 return `<button aria-label="第${i+1}講 ${l.title}" class="stone ${done(i)?'clear':isLocked(i)?'shut':'ready'} ${boss?'boss':''}" style="left:${x}%;top:${53+94*j}px" onclick="${isLocked(i)?'gate('+i+')':'lesson('+i+')'}"><b>${boss?'♛':i+1}</b><span>${label}</span></button>`
 }).join('')
 const jump=id>=0&&first>id&&first>state.jump
 const secret=chunk.every((_,j)=>state.scores[first+j]===5)
 const mapHead=btn('‹','study('+(region-1)+')','arrow')+btn('<small>第'+(chapter+1)+'章 ・ '+seas[chapter]+' '+(part+1)+'</small><br>'+topicName(chapter)+' ⌄','chooseChapter()','chapterName')+btn('›','study('+(region+1)+')','arrow')
 const treasure=state.chests.includes(region)
 const guide=animals[(chapter*7+part+2)%animals.length]
 show(dailyBar()+`<section class="reef scenic" style="${seaStyle(chapter)};--h:${[0,14,28,49,67,-24,23,54,-13,-32,73,44][chapter]}deg;--shade:${1-.045*chapter}"><header>${mapHead}</header>
 <div class="trail" style="height:${Math.max(240,94*chunk.length+27)}px"><div class="shoal">${guide}</div>${chunk.length>1?'<svg viewBox="0 0 100 495" preserveAspectRatio="none"><path d="M49 53 C26 113 20 196 37 241 S79 322 55 429" fill="none" stroke="white" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 10" vector-effect="non-scaling-stroke"/></svg>':''}${steps}</div>
 <div class="island">${jump?btn('飛び級テスト','gate('+first+')','isle'):btn(chestArt(chapter,treasure)+(treasure?'宝箱 ✓':cleared===chunk.length?'宝箱を開ける':'宝箱　'+cleared+'/'+chunk.length),'chest('+region+')','isle')}${end<365?btn('次の海域 ›','study('+(region+1)+')','isle'):''}</div></section><div class="dock">`+
 btn('資料室　'+labData[chapter].title+'　›','labList()')+btn('航海図　'+count()+' / 365','chooseChapter()')+
 (part===2?btn('中間試験','exam('+(end-1)+',-5)'):'')+
 (treasure?btn('寄り道　海底の宝探し','exam('+(end-1)+',-6)'):'')+
 (secret?btn('秘密の海域','exam('+(end-1)+',-7)'):'')+
 (lastOf(end-1)?btn('特別授業　'+topicName(chapter),'specialLesson('+chapter+')'):'')+
 (state.mistakes.length?btn('苦手を復習　'+state.mistakes.length+'問','review()'):'')+
 '<details><summary>この章の授業</summary>'+lessons.slice(chapters[chapter],chapters[chapter+1]).map((l,j)=>{const i=chapters[chapter]+j;return btn(i+1+'　'+l.title+' '+stars(i),isLocked(i)?'gate('+i+')':'lesson('+i+')')}).join('')+'</details></div>',1,'map')
}
function specialLesson(k){
 const prompts=['受け取った利息を使う場合と残す場合で、翌年の元本を並べてみよう。','注文を出した時点と実際に売買が成立した時点を分けて考えよう。','同じ株価でも利益が半分になるとPERは2倍。利益の期間をそろえてみよう。','売上と入金のタイミングの違いを見つけよう。','借入返済と営業で生まれる現金を並べてみよう。','利益が半分でも配当が同じなら、配当性向は2倍になる。','円安で売上と原価の両方が上がったら、差額を見よう。','指数と商品の比較では通貨・期間・分配金の扱いをそろえよう。','所得控除は課税対象を、税額控除は税額を減らす。','必要な保障から、公的保障と手持ちの資金を順番に引こう。','同じ金利上昇でも貸す側と借りる側で影響は違う。','収入が減った場合に何か月分の生活費を現金で賄えるか書き出そう。']
 page(topicName(k),'<div class="topic">'+animals[20]+'</div><article>'+prompts[k]+'</article>'+btn('章の総復習','exam('+(chapters[k+1]-1)+',-9)','primary')+btn('戻る','study('+zoneOf(chapters[k+1]-1)+')'),1,'特別授業')
}
function bossGauge(){
 if(current<0||!lastOf(current))return ''
 return '<div class="foe">'+animals[188+chapterOf(current)]+'<div>海の番人　'+Math.min(score,4)+' / 4<div class="bar" style="width:'+Math.min(100,score*25)+'%"></div></div></div>'
}
function hintFor(id){const l=lessons[+id.split('-')[0]];return '<details class="hint"><summary>クラゲのヒント</summary><div class="tip">'+icon(5)+'<p>'+(labFor(id)?.tip||l.key)+'</p></div></details>'}

