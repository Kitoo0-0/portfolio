const $=s=>document.querySelector(s), stories=[
['Mofeea','服饰与配饰 · 节日营销与购买路径|Fashion · Holiday campaigns & shopping journeys',[751,746,846]],
['VarietyNana','家居生活 · 多品类陈列|Homeware · Multi-category merchandising',[924,919]],
['Lyvrae','香薰蜡烛 · 品牌叙事与商品详情页|Candles · Brand storytelling & product pages',[1005,1000,1084,1079]]]
let en=location.search.includes('lang=en'),t=s=>s.split('|')[+en]||s.split('|')[0]
const detail=$('#detail'),light=$('#light'),story=$('#story')
function render(){
 document.documentElement.lang=en?'en':'zh-CN'
 $('[id=language]').textContent=en?'中文':'EN'
 document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t))
 $('#cards').innerHTML=stories.slice(0,3).map(([name,sub,ids],i)=>`<a class="card" href="#${name}"><div class="frame">${ids.slice(0,i===3?2:1).map(id=>`<img alt="${name}" src="${id}.webp">`).join('')}</div><h3>${t(sub).split(' · ')[0]}</h3></a>`).join('')

 route()
}
function zoom(id){light.querySelector('img').src=id+'.webp';light.showModal();light.scrollTop=0;light.scrollLeft=0}
function shot(id){return `<button class="shot" onclick="zoom(${id})"><img alt="${t('放大查看|Zoom in')} ${id}" src="${id}.webp"></button>`}
function route(){
 if(location.hash==='#TeddyTales')history.replaceState(null,'',location.pathname+location.search+'#creative')
 const inside=['#study','#research','#strategy','#creative','#execution','#performance'].includes(location.hash)
 document.body.classList.toggle('reading',inside)
 $('#study').hidden=!inside
 if(inside)chapters()
 const i=stories.findIndex(a=>'#'+a[0]===location.hash)
 if(light.open)light.close()
 if(i<0){detail.close();document.getElementById(location.hash.slice(1)||"top")?.scrollIntoView({behavior:"instant"});return}
 const [name,sub,ids,q,a,b]=stories[i]
 story.innerHTML='<small>SHOPIFY　/　0'+(i+1)+'</small><h2>'+name+'</h2><small>'+t(sub)+'</small>'+storeNotes(i)+'<footer><a href="#work">← '+t('全部作品|All work')+'</a><a href="#'+(stories[i+1]?.[0]||'study')+'">'+(stories[i+1]?.[0]||'Instagram')+' →</a></footer>'
 exhibits[i].forEach((_,j)=>showExhibit(i,j,0))
 if(!detail.open)detail.showModal()
 detail.scrollTop=0
}
window.onhashchange=route
detail.onclose=()=>{if(stories.some(a=>'#'+a[0]===location.hash))history.replaceState(null,'','#work')}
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