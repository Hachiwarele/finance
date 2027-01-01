const fieldNames='シイラ カツオ クロマグロ ブリ サバ イワシ サンマ サケ トビウオ カジキ サワラ シイラ幼魚 アジ カマス ダツ タチウオ ツノダシ ハタタテダイ スズメダイ ハナダイ ミノカサゴ ハリセンボン ハコフグ ウツボ チンアナゴ ニシキアナゴ ナポレオンフィッシュ ハギ ブダイ カエルアンコウ ヘラヤガラ デバスズメダイ ホホジロザメ ネコザメ トラフザメ ラブカ ノコギリエイ アカエイ シビレエイ ギンザメ マンボウ リュウグウノツカイ チョウチンアンコウ メンダコ ダイオウイカ シーラカンス フウセンウナギ ダイオウグソクムシ セイウチ アシカ オットセイ ジュゴン シロナガスクジラ ザトウクジラ マッコウクジラ イッカク スナメリ カマイルカ ピンクイルカ マナティー コウテイペンギン イワトビペンギン エトピリカ ラッコの赤ちゃん イセエビ クルマエビ シャコ ヤドカリ タラバガニ ズワイガニ シオマネキ カブトガニ ヒトデ クモヒトデ ウニ ナマコ ホタテ アワビ オウムガイ クリオネ カツオノエボシ アマクサクラゲ エチゼンクラゲ サカサクラゲ ギヤマンクラゲ カラージェリー ウリクラゲ ハナガサクラゲ アオウミウシ シンデレラウミウシ ウデフリツノザヤウミウシ ミドリガイ コウイカ ホタルイカ ミミイカ ヒョウモンダコ'.split(' ')
function populate(){
 const left=[55,45,40,36,24]
 grades.forEach(g=>left[g]--)
 const art=i=>{
  const cell=i%16
  return '<span role="img" aria-label="'+fieldNames[i]+'" class="pet" style="background-image:url(life'+Math.floor(i/16)+'.webp);background-size:400% 400%;background-position:'+cell%4*100/3+'% '+Math.floor(cell/4)*100/3+'%"></span>'
 }
 fieldNames.forEach((s,i)=>{
  species.push(s);animals.push(art(i))
  const g=[0,1,0,2,1,0,2,3,0,1,2,1,3,0,1,2][(i*7+Math.floor(i/16))%16]
  grades.push(g);left[g]--
 })
 const pool=left.flatMap((n,g)=>Array(n).fill(g))
 const myths=['月詠のクラゲ','真珠の使い','星渡りのマンタ','深海の灯守','氷海の竜','桜吹雪の精','夜明けの守り神','珊瑚の女王','潮騒の歌姫','蒼天の使者','流星の子','泡沫の王']
 const mythIds=[20,103,14,66,65,105,76,111,77,33,114,67]
 for(let i=0;i<80;i++){
  const dream=i>=68,base=dream?mythIds[i-68]:(i*37+11)%120
  const name=dream?myths[i-68]:['桜','翡翠','夕映','瑠璃','真珠'][i%5]+'・'+species[base]
  species.push(name)
  const g=dream?pool.pop():pool.splice(i*19%(pool.length-12),1)[0]
  grades.push(g)
  animals.push('<span role="img" aria-label="'+name+'" class="pet variant '+(dream?'myth':'')+'" style="--shift:'+([145,76,195,260,317][i%5])+'deg">'+animals[base]+(dream?'<i>✦</i>':'')+'</span>')
 }
}
function bestiary(from=0,filter=-1,pageIndex=0){
 const ids=species.map((_,i)=>i).filter(i=>filter===-1||filter===5&&state.owned.includes(i)||filter===6&&!state.owned.includes(i)||grades[i]===filter)
 const max=Math.max(0,Math.ceil(ids.length/16)-1)
 const tabs=['すべて',...rarities,'入手済','未入手']
 return '<div id="book'+from+'"><div class="filters">'+tabs.map((r,j)=>btn(r,'bookChange('+from+','+(j-1)+',0)',j-1===filter?'selected':'')).join('')+'</div><div class="pets">'+ids.slice(pageIndex*16,pageIndex*16+16).map(i=>btn('<small>'+rarities[grades[i]]+'</small>'+animals[i]+species[i]+'<small>'+(state.buddy===i?'相棒':state.owned.includes(i)?'×'+state.copies[i]:price(i)+' pt')+'</small>','inspectPet('+i+','+(from?0:1)+')','specimen')).join('')+'</div>'+(ids.length?'':'<p>0 / 200</p>')+'<div class="tabs">'+btn('‹','bookChange('+from+','+filter+','+Math.max(0,pageIndex-1)+')','tab')+(pageIndex+1)+' / '+(max+1)+btn('›','bookChange('+from+','+filter+','+Math.min(max,pageIndex+1)+')','tab')+'</div></div>'
}
function bookChange(from,f,p){bookState[from]=[f,p];const el=$('#book'+from);el.outerHTML=bestiary(from,f,p);$('#book'+from).scrollIntoView({block:'start'})}
function water(k,t=0){
 state.water??=[0,1,2];state.water[k]=t;save();room(k)
}
function adjustFish(k,i,prop,v){
 const pos=(state.positions??={})[i]??={};pos[prop]=+v;save()
 const el=$('#fish'+i)
 if(el)el.style[prop==='x'?'left':prop==='y'?'top':'--fish']=+v+(prop==='size'?'cqw':'%')
}
function room(k,p=0,edit=-1,live=!(state.staticRooms||[]).includes(k)){
 if(edit>=0)live=false
 if(arguments.length===4){
  state.staticRooms=(state.staticRooms||[]).filter(id=>id!==k)
  if(!live)state.staticRooms.push(k)
  save()
 }
 const ids=state.tanks[k],fish=ids.slice(p*8,p*8+8),cols=fish.length<=2?1:2,rows=Math.ceil(fish.length/cols)
 const styles=['浅瀬','夕海','深海','青の洞窟','夜光虫','氷の海','海底遺跡','深海の神殿']
 const t=state.water?.[k]??[1,0,4,5,6,7][k]
 const display=fish.map((i,j)=>{
  const row=Math.floor(j/cols),n=Math.min(cols,fish.length-row*cols),s=state.positions?.[i]||{}
  return `<button id="fish${i}" class="swimmer" onclick="room(${k},${p},${i})" aria-label="${species[i]}" style="left:${s.x??100*(j%cols+.5)/n}%;top:${s.y??100*(row+.5)/rows}%;--fish:${s.size??Math.min(36,80/rows)}cqw">${petArt(i)}</button>`
 }).join('')
 const s=state.positions?.[edit]||{},j=fish.indexOf(edit),row=Math.floor(j/cols)
 const controls=j<0?'':'<article>'+btn(species[edit]+'　›','inspectPet('+edit+')')+['x','y','size'].map((a,h)=>'<label>'+['左右','上下','大きさ'][h]+'<input type="range" min="10" max="'+(h===2?40:90)+'" value="'+(s[a]??[100*(j%cols+.5)/Math.min(cols,fish.length-row*cols),100*(row+.5)/rows,Math.min(36,80/rows)][h])+'" oninput="adjustFish('+k+','+edit+',\''+a+'\',this.value)"></label>').join('')+btn('完了','room('+k+','+p+',-1,false)','primary')+'</article>'
 page(rooms[k],'<div class="tabs">'+btn('‹','water('+k+','+(t+7)%8+')','tab')+styles[t]+btn('›','water('+k+','+(t+1)%8+')','tab')+'</div><div class="aquarium scenic" style="'+seaStyle([0,1,3,4,10,7,8,11][t])+'">'+(live?tour(k,p):display)+'</div>'+(fish.length?'<div class="desk">'+(live?btn('呼ぶ','wave()','revision'):'')+btn(live?'配置を編集':'遊泳に戻る','room('+k+','+p+',-1,'+(!live)+')','revision')+'</div>':'')+controls+(ids.length>8?'<div class="tabs">'+btn('‹','room('+k+','+Math.max(0,p-1)+')','tab')+(p+1)+' / '+Math.ceil(ids.length/8)+btn('›','room('+k+','+Math.min(p+1,Math.ceil(ids.length/8)-1)+')','tab')+'</div>':'')+btn('展示を選ぶ','log(2)','primary')+btn('水族館へ','tank()','plain'),2)
}
function evolved(i){return state.copies[i]>=10||(state.care[i]?.love||0)>=14}
function rankTitle(){return ['見習い飼育員','珊瑚の案内人','海の研究員','深海調査員','潮流の博士','海の館長'][[5,31,100,200,365].filter(n=>count()>=n).length]}
function passport(year){
 const stats=Object.entries(state.attempts).filter(([d])=>d.startsWith(year))
 const right=stats.reduce((s,[,v])=>s+v.right,0),sum=stats.reduce((s,[,v])=>s+v.total,0)
 const days=state.passed.filter(d=>d.startsWith(year))
 return '<article class="passport">'+animals[state.buddy>=0?state.buddy:20]+'<small>'+year+'　年間記録</small><h2>'+rankTitle()+'</h2>'+days.length+'日合格　'+right+' / '+sum+'問正解<div class="months">'+Array.from({length:12},(_,i)=>{let n=days.filter(d=>+d.slice(5,7)===i+1).length;return '<div><i style="height:'+2*n+'px"></i>'+(i+1)+'</div>'}).join('')+'</div></article>'
}
function trophies(){
 const data=[[count(),5,'初航海'],[count(),31,'浅瀬卒業'],[state.owned.length,50,'観察家'],[state.passed.length,100,'百日の海'],[state.owned.length,180,'収集家'],[count(),365,'館長']]
 return '<div class="medals">'+data.map(([v,n,title])=>'<div class="'+(v>=n?'won':'')+'"><b>✦</b>'+title+'<small>'+Math.min(v,n)+' / '+n+'</small></div>').join('')+'</div>'
}
function annualScores(){return yearPlan.map((title,k)=>{
 const total=chapters[k+1]-chapters[k],score=lessons.slice(chapters[k],chapters[k+1]).reduce((a,l,j)=>a+(state.scores[chapters[k]+j]||0),0)
 return '<div>'+topicName(k)+'　'+score+' / '+total*5+'<div class="bar" style="width:'+20*score/total+'%"></div></div>'
}).join('')}
function tickets(){return '<details><summary>入場券　'+count()+' / 365</summary>'+yearPlan.map((_,k)=>'<details><summary>'+topicName(k)+'</summary><div class="grid">'+lessons.slice(chapters[k],chapters[k+1]).map((l,j)=>{const i=chapters[k]+j;return btn((i+1)+'講',done(i)?'lesson('+i+')':'study('+zoneOf(i)+')',done(i)?'done':'tab')}).join('')+'</div></details>').join('')+'</details>'}

