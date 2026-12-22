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
 clearTimeout(timer); delete box.dataset.wait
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

 const ready=Promise.all(['2','0','1'].map(n=>{
   const img=new Image()
   img.src='asset13-'+n+'.png'
   return img.decode().catch(()=>{})
 }))
 const press=$('.press')
 document.querySelectorAll(".slip strong span").forEach((el,i)=>el.style.setProperty("--i",i))
 function pause(){box.toggleAttribute('data-paused',document.hidden)}
 document.addEventListener('visibilitychange',pause)
 pause()
 function play(){
   state('printing')
   box.dataset.wait=''
   void press.offsetWidth
   ready.then(()=>{delete box.dataset.wait})
 }
 $('.again').onclick=play
 press.addEventListener('animationend',e=>{
   if(e.animationName==='showTime' && box.classList.contains('printing'))state('closed')
 })
 if((location.hash && location.hash!=='#top')||still.matches)state('opened')
 else play()
 box.onkeydown=e=>{if(e.key==='Escape')state('closed')}
})()
