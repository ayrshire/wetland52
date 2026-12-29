// Game sightings are deliberately separate from field notes.
const zones=[
 {title:'淺水泥灘',ids:[0,8,5,7],mark:'waves',badge:'泥灘探路者'},
 {title:'開闊水域',ids:[2,6,9,1],mark:'pond',badge:'水面觀察家'},
 {title:'草澤田邊',ids:[3,11,10,4],mark:'reed',badge:'草澤尋蹤者'}
]
const traits=['黑白羽毛、粉紅長腿','灰背、眼後有黑色長紋','栗色頭、綠眼罩','紅色額甲、黃色嘴尖','白羽、長頸、黃嘴','灰綠腳、嘴微微上翹','短圓身體、栗紅臉頰','黑臉、湯匙狀的嘴','背上白點、長白眉','寬扁大嘴、栗色腹側','白羽、黑色細嘴','黃褐色、藏在蘆葦間']
const pal=i=>picture('pal'+i)
const found=[...new Set(read('discoveries'))].filter(id=>birds[id])
let page='explore',memoryOnly=false
const score=i=>zones[i].ids.filter(id=>found.includes(id)).length
const stamps=()=>zones.filter((_,i)=>score(i)===4).length
const level=()=>found.length===12?'濕地達人':found.length>=8?'尋鳥高手':found.length>=4?'賞鳥好手':'賞鳥新手'
const currentZone=()=>zones.findIndex((_,i)=>score(i)<4)
const progress=(value,max)=>`<div class="progress" role="progressbar" aria-label="蒐集進度" aria-valuenow="${value}" aria-valuemin="0" aria-valuemax="${max}"><div style="width:${value*100/max}%"></div></div>`
function switchPage(to){
 dialog.close()
 page=to
 if(to==='passport')passport()
 if(to==='catalog')render()
 document.querySelectorAll('main>section').forEach(el=>el.hidden=el.id!==to)
 document.querySelectorAll('nav button').forEach(b=>{
 b.classList.toggle('active',b.dataset.go===to)
 if(b.dataset.go===to)b.setAttribute('aria-current','page')
 else b.removeAttribute('aria-current')
 })
 $('footer').hidden=to==='explore'
 window.scrollTo(0,0)
}
function stampRow(){
 return `<div class="stamps">${zones.map((z,i)=>`<button data-zone="${i}" class="${score(i)===4?'earned':''}"><span class="seal seal${i}"><img alt="" src="${pal(i)}"><i>${icon(score(i)===4?'check':'lock')}</i></span>${z.title}<small>${score(i)} / 4</small></button>`).join('')}</div>`
}
function dashboard(){
 const n=found.length,done=n===12
 $('#tally').innerHTML=icon('feather')+' '+n+' / 12'
 $('#markers').innerHTML=zones.map((z,i)=>`<button class="spot spot${i}" data-zone="${i}" aria-label="探索${z.title}，已發現 ${score(i)} 種，共 4 種">
 <span class="character"><img alt="" src="${pal(i)}"><b class="${score(i)===4?'complete':''}">${score(i)===4?'✓':'!'}</b></span>
 <span class="pinlabel">${z.title}<small>${score(i)}/4</small></span></button>`).join('')
 let target='發現第一隻水鳥',hint='點選地圖上的水鳥，試試你的眼力！'
 if(n){
 target=done?'集滿 12 張鳥卡！':stamps()===0?'收集第一枚印章':stamps()===1?'再下一站，第二枚印章':'最後一枚印章'
 const remaining=4-score(currentZoneSafe())
 hint=done?'你的濕地達人紀念明信片已解鎖。':zones[currentZoneSafe()].title+'還有 '+remaining+' 種水鳥等你發現。'
 }
 $('#mission').innerHTML=`<div class="questCopy"><div class="ribbon">${icon('flag')}${done?'任務完成':'探索任務'}</div>
 <h2>${target}</h2><p>${hint}</p></div>
 <button class="primary start" ${done?'data-souvenir':'data-zone="'+currentZone()+'"'}>${icon(done?'star':'bino')}${done?'紀念明信片':n?'繼續探索':'開始探索'}${icon('arrow')}</button>`
 $('#summary').innerHTML=`<div class="split"><h2>探險進度</h2><button class="link" data-go="passport">查看手帳 ${icon('next')}</button></div>
 <div class="split stat"><b>${icon('feather')} 已發現水鳥</b><span><strong>${n}</strong> / 12 種</span></div>${progress(n,12)}
 <div class="split stat"><b>${icon('star')} 棲地印章</b><span><strong>${stamps()}</strong> / 3 枚</span></div>
 ${stampRow()}`
 if(page==='passport')passport()
}
function currentZoneSafe(){return Math.max(0,currentZone())}
function passport(){
 $('#passport').innerHTML=`<div class="split pagehead"><h2>探險手帳</h2><span class="tag">${level()}</span></div>
 <div class="row notebook"><button class="outline" data-go="logs">${icon('journal')}觀察紀錄</button><button class="outline" data-go="favs">${icon('heart')}我的收藏</button></div>
 <div class="paper"><div class="split"><h3>棲地印章</h3><b>${stamps()} / 3</b></div>
 <p>每區集齊 4 張鳥卡，解鎖一枚印章。</p>${stampRow()}
 ${found.length===12?'<button class="primary" data-souvenir>領取濕地達人紀念明信片</button>':'<small>集滿三枚即可獲得濕地達人紀念明信片。</small>'}</div>
 <div class="split pagehead"><h3>我的鳥卡</h3><b>${found.length} / 12</b></div>
 ${progress(found.length,12)}
 <div class="album">${zones.map((z,i)=>z.ids.map(id=>found.includes(id)?
 `<button data-bird="${id}"><img src="${picture(id)}" alt="">${birds[id].name}</button>`:
 `<button data-zone="${i}" class="unknown"><span>${icon(z.mark)}</span>${z.title}・？</button>`).join('')).join('')}</div>
 <p class="notice">${memoryOnly?'瀏覽器無法儲存，關閉後將失去本次進度。':'鳥卡與實地紀錄分開保存，只存於目前瀏覽器。清除網站資料會移除進度。'}</p>`
}
function instructions(){
 panel('怎麼玩？',`<img class="guidepic" src="${picture('marsh')}" alt="">
 <h3>① 選一隻嚮導鳥</h3><p>點地圖上的小鳥，進入牠的棲地。不用出門或開啟定位，在民宿也能玩。</p>
 <h3>② 對焦，找出牠是誰</h3><p>指針進入綠色區域時按快門，或使用自動對焦。比對羽毛、嘴和腳，點選符合的鳥名，答錯可以再試。</p>
 <h3>③ 收集 12 張鳥卡</h3><p>每區找到 4 種水鳥就能蓋章。集齊三枚章，可獲得一張濕地達人紀念明信片。</p>
 <p style="margin-top:16px"><small>地圖是遊戲插畫，非實際路線或即時鳥況。進度保存在本機瀏覽器。實地賞鳥請留在公共道路旁，勿入田、追鳥或播放鳥音。</small></p>
 <button class="primary" data-go="explore">回到探索地圖</button>`)
}
const pick=list=>list[Math.floor(Math.random()*list.length)]
function encounter(i){
 const z=zones[i],pending=z.ids.filter(id=>!found.includes(id))
 const id=pending.length===4?z.ids[0]:pick(pending.length?pending:z.ids)
 panel(z.title,`<div class="split hunt"><span>${pending.length?'發現水鳥蹤影！':'再次觀察'}</span><small>鳥卡 ${score(i)} / 4</small></div>
 <div class="lens"><img alt="等待對焦的水鳥" src="${picture(id)}"><div class="reticle"></div></div>
 <div class="meter"><div id="green"></div><div id="needle"></div></div>
 <p role="status" id="focusPrompt">指針進入綠色區域時，按下快門！</p>
 <button class="primary" id="shutter">${icon('camera')}按快門</button>
 <button class="skip" id="auto">自動對焦</button>`)
 $('#green').style.left=(22+Math.random()*26)+'%'
 $('#auto').onclick=()=>quiz(i,id)
 $('#shutter').onclick=()=>{
 const needle=$('#needle').getBoundingClientRect(),green=$('#green').getBoundingClientRect()
 const x=needle.left+needle.width/2
 if((x>=green.left&&x<=green.right)||matchMedia('(prefers-reduced-motion: reduce)').matches)quiz(i,id)
 else{
 $('#focusPrompt').textContent='差一點！綠色區變寬了，再試一次。'
 $('#green').style.cssText='width:60%;left:20%'
 }
 }
}
function quiz(i,id){
 const options=[id],pool=zones[i].ids
 while(options.length<3)options.splice(Math.floor(Math.random()*(options.length+1)),0,pick(pool.filter(k=>!options.includes(k))))
 panel('猜猜我是誰？',`<div class="lens sharp"><img src="${picture(id)}" alt="待辨識的水鳥插畫"></div>
 <p id="hint" role="status">仔細看圖，哪一組特徵最符合？</p>
 <div class="answers">${options.map(k=>`<button data-answer="${k}"><b>${birds[k].name}</b><span>${traits[k]}</span>${icon('next')}</button>`).join('')}</div>`)
 content.querySelectorAll('[data-answer]').forEach(btn=>btn.onclick=()=>{
 if(+btn.dataset.answer===id)reward(i,id)
 else{
 btn.disabled=true
 $('#hint').textContent='再看一次，找找「'+traits[id]+'」！'
 }
 })
}
function reward(i,id){
 const fresh=!found.includes(id)
 if(fresh){
 found.push(id)
 memoryOnly=!save('discoveries',found)
 dashboard()
 }
 const all=found.length===12,cleared=score(i)===4
 const z=zones[i],b=birds[id]
 const showReward=()=>{panel(fresh?'發現新水鳥！':'答對了！',`<div class="prize">
 <div class="prizeart"><img src="${picture(id)}" alt="${b.name}"><span>${fresh?'新鳥卡':'已蒐集'}</span></div>
 <div class="split"><h3>${b.name}</h3><small>${z.title}・${score(i)} / 4</small></div><p>${b.desc}</p></div>
 ${cleared?`<div class="won"><img src="${pal(i)}" alt="">${all?'三章集滿！濕地達人':z.badge+'・已蓋章'}</div>`:''}
 ${memoryOnly?'<p>目前無法儲存，關閉後將失去本次進度。</p>':''}
 <button class="primary" ${all?'data-souvenir':'data-zone="'+(cleared?currentZone():i)+'"'}>${all?'領取紀念明信片':cleared?'前往下一區':'繼續探索'}${icon('arrow')}</button>
 <div class="row"><button class="skip" data-go="passport">查看手帳</button><button class="skip" data-go="explore">回到地圖</button></div>`)}
 showReward()
}
async function postcard(){
 if(found.length!==12)return
 panel('濕地達人紀念明信片','<div id="souvenir">正在製作明信片…</div>')
 const holder=$('#souvenir')
 try{
 const src=['marsh','pal0','pal1','pal2']
 const imgs=await Promise.all(src.map(async key=>{const im=new Image();im.src=picture(key);await im.decode();return im}))
 const canvas=document.createElement('canvas')
 canvas.width=1080;canvas.height=1280
 const ctx=canvas.getContext('2d')
 ctx.fillStyle='#fffaf0';ctx.fillRect(0,0,1080,1280)
 ctx.drawImage(imgs[0],0,0,1080,360)
 ctx.fillStyle='#194f42';ctx.textAlign='center'
 const write=(s,y,size)=>{ctx.font='bold '+size+'px sans-serif';ctx.fillText(s,540,y)}
 write('宜蘭・五十二甲濕地',490,46)
 write('濕 地 達 人',655,113)
 write('12 種水鳥　・　3 枚棲地印章',760,43)
 zones.forEach((z,i)=>ctx.drawImage(imgs[i+1],95+i*320,830,245,245))
 write('水鳥漫遊　｜　'+new Date().toLocaleDateString('zh-TW',{timeZone:'Asia/Taipei'}),1180,39)
 const data=canvas.toDataURL('image/jpeg',0.92)
 holder.innerHTML=`<img class="guidepic" src="${data}" alt="濕地達人紀念明信片"><a class="primary download" download="五十二甲濕地.jpg" href="${data}">下載明信片</a><small>也可長按圖片儲存，或截圖留念。</small>`
 }catch{holder.textContent='明信片載入失敗，請關閉後重新開啟。'}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 if('zone'in b.dataset)encounter(+b.dataset.zone)
 if('souvenir'in b.dataset)postcard()
})
$('#scenery').src=picture('map')
dashboard()
render()
