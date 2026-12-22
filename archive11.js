const still=matchMedia('(prefers-reduced-motion: reduce)')
for(const id of ['tiles','rows']){
 $('#'+id).onclick=()=>{
  $('#cards').classList.toggle('list',id==='rows')
  for(const b of document.querySelectorAll('.workhead button'))b.setAttribute('aria-pressed',b.id===id)
  if(!still.matches)$('#cards').animate([{opacity:.45,transform:'translateY(10px)'},{}],350)
 }
}
const observer=new IntersectionObserver(items=>items.forEach(({target,isIntersecting})=>{
 if(isIntersecting&&!still.matches){target.animate([{opacity:.3,transform:'translateY(22px)'},{}],{duration:550,easing:'ease-out'});observer.unobserve(target)}
}))
document.querySelectorAll('.card,.spread').forEach(el=>observer.observe(el))
;(()=>{
 const box=$('#archive'), sheet=$('.sheet'), lid=$('.lid'), control=$('.control')
 let timer
 function state(mode){
 clearTimeout(timer)
 box.className=mode
 const open=mode==='opened'
 sheet.inert=!open
 $('.press').inert=mode!=='printing'
 lid.inert=mode==='printing'
 lid.setAttribute('aria-expanded',open)
 lid.setAttribute('aria-label',open?'合上档案 Close':'打开档案 Open')
 control.dataset.t= open?'合上档案　↶|Close file　↶':mode==='closed'?'翻开档案　→|Open file　→':'跳过动画　→|Skip intro　→'
 control.textContent=t(control.dataset.t)
 }
 function toggle(){state(box.className==='opened'?'closed':'opened')}
 control.onclick=lid.onclick=toggle
 $('.slip').onclick=()=>{state('closed');timer=setTimeout(toggle,850)}
 state(still.matches||location.hash?'opened':'printing')
 if(box.className==='printing')timer=setTimeout(()=>state('closed'),3700)
 box.onkeydown=e=>{if(e.key==='Escape')state('closed')}
})()
