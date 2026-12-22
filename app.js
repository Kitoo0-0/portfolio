const $=s=>document.querySelector(s), stories=[
['Lyvrae','香薰蜡烛 · 品牌叙事与商品详情页|Candles · Brand storytelling & product pages',[1005,1000,1084,1079],
'隔着屏幕，怎样让人想象一款香气？|How can a shopper imagine a fragrance online?',
'我从点燃蜡烛的瞬间切入，再用材质、手工制作和居家场景讲述产品故事。首页给人第一印象，详情页则把香型、价格和支付入口放在一起。|I opened with the moment a candle is lit, then moved through materials, craft and home rituals. On the product page I grouped scent choices, price and payment controls.',
'长页保留固定加购栏，让读完香调与 FAQ 的顾客随时返回购买。后续可对比不同位置的加购点击。截图里的评价与数字未经核验。|A sticky cart bar stays within reach while shoppers read scent notes and FAQs. I would compare clicks by placement. Reviews and figures in the screenshots are unverified.'],
['Mofeea','服饰配饰 · 节日营销与购买路径|Fashion · Holiday campaigns & shopping journeys',[751,746,846],
'顾客看见节日优惠后，下一步去哪？|Where do shoppers go after seeing a holiday offer?',
'我把赠礼活动放在首屏，接着展示分类和节日穿搭。知道自己想买什么的人可以直达品类，还在找灵感的人可以从造型进入系列。|I led with a gift offer, followed by categories and holiday looks. Shoppers with a specific item in mind can jump into a category. Others can browse by outfit.',
'服装详情强调尺码、模特信息和护理方式，配饰则优先展示佩戴效果。下一步可以比较分类和穿搭入口带来的商品页访问。|Apparel pages highlight sizing, model details and care. Accessories show how the pieces look when worn. I would compare product visits from category links and styled looks.'],
['VarietyNana','家居生活 · 多品类陈列|Homeware · Multi-category merchandising',[924,919],
'餐具、灯具和家纺如何共用一个首页？|How can tableware, lighting and textiles share a storefront?',
'我按生活场景分区，用暖棕、低饱和绿与自然材质统一视觉。顾客可以先看到产品摆在家中的样子，再浏览同一场景里的单品。|I organized the store by living space. Warm browns, muted greens and natural materials connect the collections. Each scene introduces a room before shoppers browse its individual pieces.',
'每张商品卡片都在相同位置展示名称、价格和加购入口。后续可以观察用户在场景图与单品卡片间的点击分布。|Product names, prices and cart controls stay in consistent positions. I would compare clicks on room imagery with clicks on individual items.'],
['TeddyTales','Instagram · 自主研究与模拟提案|Instagram · Independent concept study',[1932,1935,2025,2028],
'怎样让 Lina Bear 成为读者愿意追下去的角色？|What makes Lina Bear worth following?',
'从 Maileg 的日常场景、Jellycat 的礼赠仪式和 Sylvanian Families 的角色关系中，我提炼出四个圣诞选题。让 Lina 用第一人称邀请读者分享自己的节日习惯。|Drawing on Maileg’s everyday scenes, Jellycat’s gift rituals and Sylvanian Families’ character relationships, I planned four Christmas posts in Lina’s voice.',
'下方日期为示例排期。内容未经品牌委托，指标为观察计划，没有实际发布数据。|The dates below are illustrative. This independent proposal was not commissioned. Metrics are targets for observation, with no published results.']]
const posts=[['Christmas Wish','My little wish for Christmas? More moments with you. What’s yours?','Feed · 评论与分享率|Feed · Comments and share rate'],['Christmas Baking','A little flour, a lot of love. What are you baking this Christmas?','Feed / Stories · 评论与回复|Feed / Stories · Comments and replies'],['Christmas OOTD','Lina’s Christmas OOTD is ready! Which piece would you pick first?','轮播 · 收藏率与商品咨询|Carousel · Save rate and product inquiries'],['A Bear-y Christmas','A very bear-y Christmas! Tag someone who makes your holidays warmer.','Feed / Reels 封面 · 分享率|Feed / Reels cover · Share rate']]
let en=location.search.includes('lang=en'),t=s=>s.split('|')[+en]||s.split('|')[0]
const detail=$('#detail'),light=$('#light'),story=$('#story')
function render(){
 document.documentElement.lang=en?'en':'zh-CN'
 $('[id=language]').textContent=en?'中文':'EN'
 document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t))
 $('#cards').innerHTML=stories.slice(0,3).map(([name,sub,ids],i)=>`<a class="card" href="#${name}"><div class="frame">${ids.slice(0,i===3?2:1).map(id=>`<img alt="${name}" src="${id}.webp">`).join('')}</div><h3>${name}<span>↗</span></h3><div>${t(sub)}</div></a>`).join('')

 route()
}
function zoom(id){light.querySelector('img').src=id+'.webp';light.showModal();light.scrollTop=0;light.scrollLeft=0}
function shot(id){return `<button class="shot" onclick="zoom(${id})"><img alt="${t('放大查看|Zoom in')} ${id}" src="${id}.webp"></button>`}
function post(i){
 const [title,body,kpi]=posts[i]
 $('#post').innerHTML=shot(stories[3][2][i])+`<div><h3>${title}</h3><p>${body}</p><p>${t(briefs[i])}</p><small>${t(kpi)}</small></div>`
 document.querySelectorAll('#story .pill').forEach((b,j)=>b.style.background=i===j?'#a14330':'')
}
function route(){
 const inside=['#study','#research','#strategy','#creative'].includes(location.hash)
 if(location.hash!=='#TeddyTales'){
  document.body.classList.toggle('reading',inside)
  $('#study').hidden=!inside
  if(inside)chapters()
 }
 const i=stories.findIndex(a=>'#'+a[0]===location.hash)
 if(light.open)light.close()
 if(i<0){detail.close();document.getElementById(location.hash.slice(1)||"top")?.scrollIntoView({behavior:"instant"});return}
 const [name,sub,ids,q,a,b]=stories[i]
 story.innerHTML=`<small>${i===3?'INSTAGRAM':'SHOPIFY'}　/　0${i+1}</small><h2>${name}</h2><h3>${t(q)}</h3>${i===3?'<p>'+t(a)+'</p><p>'+t(b)+'</p><a href="#study">'+t('查看完整研究 ↓|Read the study ↓')+'</a>':''}${i===3?'':'<small>'+t(sub)+'</small>'}`+(i===3?'<h3>December</h3>'+[6,13,20,25].map((n,j)=>`<button class="pill" onclick="post(${j})">12/${n}</button>`).join('')+'<div id="post" class="grid"></div>':storeNotes(i))+`<footer><a href="#work">← ${t('全部作品|All work')}</a><a href="#${stories[(i+1)%4][0]}">${stories[(i+1)%4][0]} →</a></footer>`
 if(i===3)post(window.photoIndex||0)
 else [0,1].forEach(j=>showExhibit(i,j,0))
 if(!detail.open)detail.showModal()
 detail.scrollTop=0
}
window.onhashchange=route
detail.onclose=()=>{if(stories.some(a=>'#'+a[0]===location.hash))history.replaceState(null,'',location.hash==='#TeddyTales'?($('#study').hidden?'#social':'#creative'):'#work')}
for(const d of [light,detail]){
 d.querySelector('button').onclick=()=>d.close()
 d.onclick=e=>{if(e.target===d)d.close()}
}
light.querySelector('img').onclick=e=>e.target.classList.toggle('big')
light.onclose=()=>light.querySelector('img').classList.remove('big')
$('#language').onclick=()=>{en=!en;history.replaceState(null,'',location.pathname+(en?'?lang=en':'')+location.hash);render()}
if(profile.name)$('#person').textContent=profile.name
if(profile.school)$('#school').textContent=profile.school
if(profile.photo){
 const portrait=$('#portrait')
 portrait.onerror=()=>{portrait.onerror=null;portrait.src='camera.png';portrait.className=''}
 portrait.className='custom'
 portrait.src=profile.photo
}
if(profile.email){$('#contact').textContent=profile.email;$('#contact').href='mailto:'+profile.email}
render()
