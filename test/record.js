function snapshot(){
 try{
 const k=key+'.snap',d=dayKey(),days=JSON.parse(localStorage.getItem(k)||'[]')
 if(days[0]===d)return
 localStorage.setItem(k+d,JSON.stringify(state))
 days.unshift(d);if(days.length>7)localStorage.removeItem(k+days.pop())
 localStorage.setItem(k,JSON.stringify(days))
 }catch{}
}
function backups(){
 try{return '<details><summary>自動保存から復元</summary>'+JSON.parse(localStorage.getItem(key+'.snap')||'[]').filter(d=>/^\d{4}-\d\d-\d\d$/.test(d)).map(d=>btn(d,'restore(new Blob([localStorage.getItem(key+\'.snap'+d+'\')]))')).join('')+'</details>'}catch{return ''}
}
function radar(){
 const xy=(k,v)=>[150+v*Math.sin(Math.PI*k/3),119-v*Math.cos(Math.PI*k/3)].join(',')
 const points=m=>Array.from({length:6},(_,k)=>xy(k,m(k))).join(' ')
 const totals=Array.from({length:6},(_,k)=>lessons.slice(chapters[k*2],chapters[k*2+2]).reduce((s,_,i)=>s+(state.scores[chapters[k*2]+i]||0),0)/(5*(chapters[k*2+2]-chapters[k*2])))
 return '<article><h2>分野別の達成率</h2><svg viewBox="0 0 300 246" style="width:100%;font-size:12px;text-anchor:middle">'+[20,40,60,80].map(r=>'<polygon fill="none" stroke="#b9dce6" points="'+points(()=>r)+'"/>').join('')+'<polygon stroke="#008695" stroke-width="3" fill="#36ced780" points="'+points(k=>totals[k]*80)+'"/>'+['基礎・取引','株価・決算','財務・配当','経済・投信','税・保障','企業・戦略'].map((s,k)=>'<g transform="translate('+xy(k,103)+')"><text>'+s+'</text><text y="14">'+Math.round(100*totals[k])+'%</text></g>').join('')+'</svg></article>'
}
function yearGrid(y){
 const t=Date.UTC(+y,0,1)
 let grid=''
 for(let i=0;t+i*864e5<Date.UTC(+y+1,0,1);i++){
 const d=new Date(t+i*864e5).toISOString().slice(0,10),n=state.attempts[d]?.total||0
 grid+='<i title="'+d+'　'+n+'問" style="background:'+(!n?'#e5f3f8':n<5?'#96e0e2':n<10?'#11afbb':'#07537d')+'"></i>'
 }
 return '<article><h2>'+y+'年の解答数</h2><div class="heat" style="--start:'+(1+new Date(t).getUTCDay())+'">'+grid+'</div><small>薄い色から順に　0・1〜4・5〜9・10問以上</small></article>'
}
function fieldNote(i){
 const info=[[/クラゲ|ジェリー/,'傘を縮めて水を押し出す動きに注目。'],[/タコ|イカ|メンダコ/,'腕の付け根の中央に口があるよ。'],[/イルカ|シャチ|クジラ|ベルーガ/,'尾びれを上下に振って進む哺乳類。'],[/クマノミ/,'イソギンチャクの触手の間がすみか。'],[/ペンギン/,'水中では翼を使って泳ぐよ。'],[/カメ/,'肺で呼吸するため水面に顔を出すよ。'],[/マンタ|エイ/,'翼のように大きな胸びれを動かして泳ぐよ。']]
 const note=i>=188?seas[i-188]+'の番人':info.find(([r])=>r.test(species[i]))?.[1]
 return note?'<small>'+note+'</small>':''
}
if(typeof navigator!=='undefined'&&'serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})

