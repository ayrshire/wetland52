const $=s=>document.querySelector(s)
const icons={
feather:'M3 21 16 8M6 18v-6l8-8a5 5 0 0 1 7 7l-2 2h-4l2 2-3 3Z',
flag:'M5 22V4q4-3 8 0t8-1v11q-4 3-8 1t-8 0',
check:'M4 13l5 5L20 6',
lock:'M6 10h12q2 0 2 2v7q0 2-2 2H6q-2 0-2-2v-7q0-2 2-2Zm2 0V7a4 4 0 1 1 8 0v3m-4 5v2',
camera:'M3 7h4l2-3h6l2 3h4q1 0 1 2v10H2V9q0-2 1-2Zm13 6a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
star:'M12 2l3 6.5L22 10l-5 5 1 7-6-3.5L6 22l1-7-5-5 7-1.5Z',
book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5Q17 3 12 6v15',
map:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17m6-14v17',
journal:'M6 3h12q2 0 2 2v14q0 2-2 2H6q-2 0-2-2V5q0-2 2-2ZM2 7h4m-4 5h4m-4 5h4m4-10h6m-6 4h4',
heart:'M12 21 3.4 12.6C-2 6 6-1 12 5.8 18-1 26 6 20.6 12.6Z',
pin:'M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Zm-2 5.5 5 5',
filter:'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 0-4 0 2 2 0 0 0 4 0Zm6 10a2 2 0 1 0-4 0 2 2 0 0 0 4 0Z',
arrow:'M4 12h16m-6-6 6 6-6 6',
bino:'M10 17a4.25 4.25 0 1 1-8.5 0 4.25 4.25 0 0 1 8.5 0Zm4 0a4.25 4.25 0 1 0 8.5 0 4.25 4.25 0 0 0-8.5 0ZM2 15l3-9q1-2 5 0v11m4 0V6q4-2 5 0l3 9M10 9h4m-4 5h4M7 3h2m6 0h2',
all:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
waves:'M2 7q2-3 5 0t5 0 5 0 5 0M2 12q2-3 5 0t5 0 5 0 5 0M2 17q2-3 5 0t5 0 5 0 5 0',
reed:'M8 20Q7 12 2 9m9 11V9m3 11 4-10m-7 0q-1.5 0-1.5-1.5v-5a1.5 1.5 0 0 1 3 0v5Q12.5 10 11 10Zm7 0q-1.5-.4-1-2l1-3a1.5 1.5 0 0 1 3 1l-1 3q-.5 1.5-2 1ZM3 21h17',
mud:'M2 10Q7 9 11 6t11-2M3 14h7m4-3h6M6 19h4m5-2h7',
pond:'M2 15q2-3 5 0t5 0 5 0 5 0M2 20q2-3 5 0t5 0 5 0 5 0M7 11a5 5 0 0 1 10 0M12 2v1M3 5l1 1m16 0 1-1',
rice:'M4 21 19 4M7 18Q1 17 3 10q5 1 4 8Zm5-6Q6 11 8 5q5 1 4 7Zm-4 5q5 6 10 1-4-4-10-1Zm5-6q5 5 9-1-5-3-9 1Zm2-4q0-6 6-5 0 6-6 5Z',
close:'M5 5l14 14M19 5 5 19',back:'M20 12H4m6 6-6-6 6-6',plus:'M12 4v16M4 12h16',next:'M9 5l7 7-7 7'
}
const icon=k=>`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[k]}"/></svg>`
document.querySelectorAll('[data-i]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.i)))
const places=['全部','淺水區','開闊水域','泥灘地','草澤區','稻田']
const marks=['all','waves','pond','mud','reed','rice']
const birds=[
['高蹺鴴','Black-winged Stilt','留鳥','135','黑白','長腿','黑翅配白身，一雙粉紅色長腿格外醒目。細長的黑嘴像一根直針。','留意牠跨步的姿勢。牠會在水中來回走動，低頭啄取水裡的小蟲。有些族群也會隨季節遷徙。'],
['蒼鷺','Grey Heron','冬候鳥','125','灰色','長腿','灰背、白臉，成鳥眼後有一道延伸到後腦的黑色長紋。嘴粗長，像一把魚叉。','找找水邊靜止不動的灰色身影。牠常縮著脖子等待，魚游近時才突然伸頸出擊。'],
['小水鴨','Eurasian Teal','冬候鳥','125','褐色','游泳','繁殖羽雄鳥的栗色頭部有一道綠色眼罩。雌鳥多為褐色斑紋，飛行時可見綠色翼鏡。','先用望遠鏡掃過整群鴨子，找體型嬌小、常把嘴貼在水面濾食的個體。'],
['紅冠水雞','Common Moorhen','留鳥','245','深色','游泳','成鳥全身灰黑，紅色額甲連著紅嘴，嘴尖鮮黃。身體兩側各有一道白線。','沿著草叢邊緣慢慢看。牠游泳時頭會前後擺動，上岸時常翹起尾巴露出白斑。'],
['大白鷺','Great Egret','冬候鳥','125','白色','長腿','體型高大，白羽、黑腳，頸部很長。非繁殖期嘴多為黃色，繁殖期可轉黑。','和附近的小白鷺比一比，牠的嘴角裂線延伸到眼後，步伐也常較慢。部分個體全年可見。'],
['青足鷸','Common Greenshank','冬候鳥','135','灰色','長腿','身體上灰下白，腳呈灰綠色，長嘴的前端略向上翹。','觀察牠突然加快腳步的時刻。牠會半張嘴在淺水裡追逐小魚，飛起時露出白色背楔。'],
['小鸊鷉','Little Grebe','留鳥','24','深色','潛水','身體短圓，尾巴幾乎看不見。繁殖羽的臉頰和頸側呈栗紅色，嘴角有淡黃色斑。','牠潛入水中後，把視線放寬一點，數數看幾秒後會從哪裡浮出來。又名小䴙䴘。'],
['黑面琵鷺','Black-faced Spoonbill','冬候鳥','13','白色','長腿','全身白色，裸露的黑色臉皮和長嘴連成一片，嘴的末端扁平如湯匙。','在五十二甲較少見。若幸運遇見，請遠觀牠如何把嘴浸入水中，左右掃動捕捉小魚蝦。'],
['鷹斑鷸','Wood Sandpiper','過境鳥','135','褐色','長腿','深褐色背上布滿淡色小斑點，白眉線伸過眼後，腳黃綠色。','找找田埂旁和淺泥地的小型涉禽。牠常走幾步就低頭啄食，春秋過境時可留意，也有個體度冬。'],
['琵嘴鴨','Northern Shoveler','冬候鳥','125','彩色','游泳','嘴又扁又寬，前端像一把鏟子。繁殖羽雄鳥頭部墨綠、胸白、腹側栗色，雌鳥多為褐色。','觀察成群游動的鴨子，有時牠們會一邊繞圈，一邊用寬大的嘴濾取食物。'],
['小白鷺','Little Egret','留鳥','135','白色','長腿','全身白色，黑色細嘴，黑腿配黃色腳趾，像穿了黃襪子。繁殖時頭後會長出細長飾羽。','留意牠在水裡抖動腳趾的動作，這能讓躲在底下的小動物跑出來。'],
['黃小鷺','Yellow Bittern','夏候鳥','45','褐色','藏草叢','體型小，身上多為黃褐色，嘴細長尖銳。雄鳥頭頂黑色，雌鳥頸部常帶縱紋。','從遠處找一找蘆葦間垂直的淺色長頸。牠警戒時會伸直頸部，讓自己看起來像一根草莖。部分個體也會度冬。']
].map(([name,en,season,hab,color,shape,desc,tip],id)=>({id,name,en,season,hab,color,shape,desc,tip}))
const picture=id=>'art/'+id+'.webp'
const dialog=$('dialog'),content=$('#content'),query=$('#query')
const escapeHTML=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const read=k=>{try{return JSON.parse(localStorage.getItem('52jia-'+k))||[]}catch{return []}}
let favs=read('favs'),logs=read('logs'),place=0,filters={},timer,backTo=null
function save(k,data){try{localStorage.setItem('52jia-'+k,JSON.stringify(data));return true}catch{toast('無法儲存，請檢查瀏覽器權限');return false}}
function toast(t){
 const el=$('#toast');(dialog.open?dialog:document.body).append(el);el.textContent=t;el.style.display='block'
 clearTimeout(timer);timer=setTimeout(()=>el.style.display='none',1800)
}
const tag=b=>`<span class="tag ${b.season==='留鳥'?'':b.season==='夏候鳥'?'summer':'winter'}">${b.season}</span>`
function heart(id){
 const on=favs.includes(id)
 return `<button class="circle ${on?'liked':''}" data-like="${id}" aria-pressed="${on}" aria-label="${on?'取消收藏':'收藏'}${birds[id].name}">${icon('heart')}</button>`
}
function filtered(f){
 const q=query.value.trim().toLowerCase()
 return birds.filter(b=>(!place||b.hab.includes(place))&&Object.entries(f).every(([k,v])=>!v||b[k]===v)&&[b.name,b.en,b.desc,b.tip,b.season,b.color,b.shape].join(' ').toLowerCase().includes(q))
}
function render(){
 $('#habitats').innerHTML=places.map((p,i)=>`<button data-place="${i}" class="${i===place?'selected':''}" aria-pressed="${i===place}">${icon(marks[i])}${p}</button>`).join('')
 const count=Object.values(filters).filter(Boolean).length
 $('#filters').innerHTML=icon('filter')+'篩選'+(count?' ('+count+')':'')
 $('#filters').classList.toggle('on',!!count)
 const list=filtered(filters)
 $('#total').textContent='共 '+list.length+' 種'
 $('#grid').innerHTML=list.map(b=>`<article><button class="card" data-bird="${b.id}"><img src="${picture(b.id)}" alt=""><span class="info">${found.includes(b.id)?'<span class="got">已發現</span>':''}<span class="split"><span class="name">${b.name}</span>${tag(b)}</span><span class="en">${b.en}</span></span></button>${heart(b.id)}</article>`).join('')||'<div class="empty">沒有符合的水鳥，試著減少搜尋條件。<br><button class="outline" id="reset">清除所有條件</button></div>'
}
query.oninput=render
function reset(){place=0;filters={};query.value='';render();$('#habitats').scrollLeft=0}
function show(html,prev=null){
 backTo=prev;content.innerHTML=html
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
 content.querySelector('button')?.focus({preventScroll:true})
}
const closeBtn=()=>`<button class="circle" data-close aria-label="關閉">${icon('close')}</button>`
const backBtn=()=>`<button class="circle left" data-back aria-label="返回">${icon('back')}</button>`
function panel(title,body,prev){
 show(`<div class="panel"><div class="split"><div class="row">${prev?backBtn():''}<h2 style="flex:auto" id="title">${title}</h2></div>${closeBtn()}</div>${body}</div>`,prev)
}
function openFilters(){
 let draft={...filters}
 const group=(k,title,opts)=>`<h3>${title}</h3><div class="choices">${['',...opts].map(v=>`<button data-key="${k}" data-value="${v}">${v||'不限'}</button>`).join('')}</div>`
 panel('篩選水鳥',group('season','常見居留類型',['留鳥','冬候鳥','夏候鳥','過境鳥'])+group('color','圖中主色',['黑白','白色','灰色','褐色','深色','彩色'])+group('shape','外形或行為',['長腿','游泳','潛水','藏草叢'])+'<div class="row" style="margin-top:20px"><button id="clear" class="outline">重設篩選</button><button class="primary" style="margin:0" id="apply"></button></div>')
 function sync(){
 content.querySelectorAll('[data-key]').forEach(btn=>{
 const {key,value}=btn.dataset,active=(draft[key]||'')===value
 btn.classList.toggle('selected',active);btn.setAttribute('aria-pressed',active)
 btn.onclick=()=>{draft[key]=value;sync()}
 })
 $('#apply').textContent='查看 '+filtered(draft).length+' 種'
 }
 sync();$('#clear').onclick=()=>{draft={};sync()};$('#apply').onclick=()=>{filters=draft;render();dialog.close()}
}
$('#filters').onclick=openFilters
function detail(id,prev){
 const b=birds[id]
 show(`<div class="cover"><img src="${picture(id)}" alt="${b.name}水彩示意圖">${prev?backBtn():''}${closeBtn()}</div>
 <div class="panel"><div class="split"><h2 id="title">${b.name}</h2>${heart(id)}</div><div class="en">${b.en}</div>
 <div style="margin-top:12px">${tag(b)}　<small>${[...b.hab].map(i=>places[i]).join('・')}</small></div>
 <h3>辨識特徵</h3><p>${b.desc}</p><h3>觀察提示</h3><p>${b.tip}</p>
 <button class="primary" id="log">${icon('plus')}記錄實地觀察</button></div>`,prev)
 $('#log').onclick=()=>logForm(id,()=>detail(id,prev))
}
const entry=(id,sub=birds[id].en,attr='data-bird="'+id+'"')=>`<button class="entry" ${attr}><img src="${picture(id)}" alt=""><span><b>${birds[id].name}</b><br><small>${sub}</small></span>${icon('next')}</button>`
const empty=msg=>`<div class="empty">${msg}<br><button class="outline" data-go="catalog">瀏覽水鳥圖鑑</button></div>`
function favorites(){panel('我的收藏',favs.map(id=>entry(id)).join('')||empty('點選水鳥旁的愛心，收藏想再看的鳥。'));listHandler(favorites)}
function listHandler(prev){
 content.querySelectorAll('[data-bird]').forEach(btn=>btn.onclick=e=>{e.stopPropagation();detail(+btn.dataset.bird,prev)})
}
const steps=[
 ['淺水與泥灘','先看腳，再看嘴','從公共道路旁望向積水較淺的田區。找出粉紅長腿、黃綠腳和灰綠腳，再比一比，哪一隻鳥的嘴尖微微上翹？',[0,8,5]],
 ['開闊水域','看看誰潛進水裡','把望遠鏡對準平靜的水面。鴨子常把頭埋進水裡，尾巴還露在外頭。若整隻鳥突然消失又在別處冒出來，可能是小鸊鷉。',[6,2,9]],
 ['草澤與田邊','在草叢邊等一等','看水草和水面交界的地方。有紅嘴的黑色身影游出來嗎？再找找蘆葦間像枯草的黃小鷺。留在原地，讓鳥自己出現。',[3,11,10]]
]
function guide(i=0){
 const [site,title,tip,ids]=steps[i]
 panel('濕地導覽',`<img class="guidepic" src="${picture('marsh')}" alt="濕地風景示意">
 ${i===0?'<p>五十二甲濕地位在冬山河東側、利澤簡橋附近。每年 10 月到隔年 2 月是候鳥旺季。從安全的公共道路旁，依眼前的棲地選一站觀察。</p><div style="margin-top:10px"><a href="https://www.google.com/maps/search/?api=1&query=宜蘭五十二甲濕地" target="_blank" rel="noopener">在地圖查看濕地位置 ↗</a></div>':''}
 <div class="choices">${steps.map(([s],j)=>`<button class="${i===j?'selected':''}" data-step="${j}">${s}</button>`).join('')}</div>
 <h3>${i+1} / 3　${title}</h3><p>${tip}</p>${ids.map(id=>entry(id)).join('')}
 <p style="margin-top:14px"><small>請勿進入私人農田、靠近鳥巢、播放鳥音或使用閃光燈。鳥兒若停止覓食並警戒，請慢慢退後。</small></p>
 <button class="primary" ${i===2?'data-go="catalog"':'data-step="'+(i+1)+'"'}>${i===2?'完成導覽，查看圖鑑':'下一站・'+steps[i+1][0]}${icon('arrow')}</button>`)
 listHandler(()=>guide(i))
}
function records(){
 const rows=logs.map((v,index)=>({...v,index})).sort((a,b)=>b.date.localeCompare(a.date))
 panel('觀察紀錄',`<p style="margin:16px 0">實地觀察 ${new Set(logs.map(v=>v.id)).size} 種水鳥，共 ${logs.length} 筆紀錄。<br><small>收藏和紀錄只儲存在目前的瀏覽器。</small></p>
 ${rows.map(v=>entry(v.id,v.date+' ・ '+v.n+' 隻<br>'+escapeHTML(v.note),'data-edit="'+v.index+'"')).join('')}
 <button class="primary" id="newlog">${icon('plus')}新增實地紀錄</button>`)
 $('#newlog').onclick=()=>logForm(0,records)
}
function logForm(id,prev,index){
 const today=new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Taipei'})
 const old=logs[index]
 panel(old?'編輯觀察紀錄':'新增實地紀錄',`<form>
 <label class="field" for="species">鳥種</label><select id="species">${birds.map(b=>`<option value="${b.id}" ${id===b.id?'selected':''}>${b.name}</option>`).join('')}</select>
 <label class="field" for="date">觀察日期</label><input type="date" id="date" required max="${today}" value="${old?.date||today}">
 <label class="field" for="number">數量（隻）</label><input id="number" type="number" required min="1" max="99999" value="${old?.n||1}">
 <label class="field" for="note">筆記（選填）</label><textarea id="note" rows="3" maxlength="500" placeholder="在哪裡看到牠？牠在做什麼？">${escapeHTML(old?.note||'')}</textarea>
 <button class="primary">儲存紀錄</button></form>${old?'<button class="text" style="margin-top:20px" id="delete">刪除此筆紀錄</button>':''}`,prev)
 function update(next){if(save('logs',next)){logs=next;records()}}
 $('form').onsubmit=e=>{
 e.preventDefault()
 const item={id:+$('#species').value,date:$('#date').value,n:+$('#number').value,note:$('#note').value.trim()}
 const next=logs.slice();if(old)next[index]=item;else next.unshift(item);update(next)
 }
 if(old)$('#delete').onclick=()=>{if(confirm('確定刪除這筆觀察紀錄？'))update(logs.filter((_,i)=>i!==index))}
}
$('#credits').onclick=()=>panel('圖鑑說明與資料來源',`<h3>關於這本圖鑑</h3><p>選錄 12 種水鳥。水彩圖由 AI 生成，僅供示意。羽色會因季節、性別及年齡而異，請搭配實地觀察與專業圖鑑確認。居留類型為代表性分類，並非即時鳥況。導覽按棲地分類，並非實際步行路線。</p>
 <h3>延伸閱讀</h3>
 <a target="_blank" rel="noopener" href="https://travel.yilan.gov.tw/zh-tw/attraction/387/">宜蘭勁好玩・五十二甲溼地</a><br>
 <a target="_blank" rel="noopener" href="https://tcmb.culture.tw/zh-tw/detail?id=603608&indexCode=Culture_Object">國家文化記憶庫・五十二甲濕地</a><br>
 <a target="_blank" rel="noopener" href="https://www.twaes.org.tw/soae/Public/Data/2024051610315621.pdf">五十二甲濕地生態調查摘要（PDF）</a><br>
 <a target="_blank" rel="noopener" href="https://www.tad.gov.tw/m1.aspx?id=A12-00577&sNo=0001106">交通部觀光署・宜蘭縣</a>`)
$('#home').onclick=e=>{e.preventDefault();switchPage('explore')}
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
document.addEventListener('click',e=>{
 const btn=e.target.closest('button')
 if(!btn)return
 const d=btn.dataset
 if(d.go){
 if(['catalog','explore','passport'].includes(d.go))switchPage(d.go)
 if(d.go==='help')instructions()
 if(d.go==='guide')guide()
 if(d.go==='logs')records()
 if(d.go==='favs')favorites()
 }else if('place'in d){place=+d.place;render();$('#habitats .selected').scrollIntoView({block:'nearest',inline:'nearest'})}
 else if('bird'in d)detail(+d.bird)
 else if('step'in d)guide(+d.step)
 else if('edit'in d)logForm(logs[d.edit].id,records,+d.edit)
 else if('back'in d)backTo()
 else if('close'in d)dialog.close()
 else if(btn.id==='reset')reset()
 else if('like'in d){
 const id=+d.like,was=favs.includes(id),next=was?favs.filter(i=>i!==id):[id,...favs]
 if(save('favs',next)){
 favs=next
 document.querySelectorAll('[data-like="'+id+'"]').forEach(el=>el.outerHTML=heart(id))
 toast(was?'已取消收藏':'已加入我的收藏')
 }
 }
})
