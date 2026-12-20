const still=matchMedia('(prefers-reduced-motion: reduce)')
let picture=0
$('#camera').onclick=()=>{
 const img=$('#photo img')
 img.src=stories[3][2][++picture%4]+'.webp'
 window.photoIndex=picture%4
 if(still.matches)return
 $('#camera em').animate([{opacity:0},{opacity:1},{opacity:0}],300)
 img.animate([{opacity:.1,transform:'scale(.95)'},{opacity:1,transform:'none'}],600)
}
for(const id of ['tiles','rows']){
 $('#'+id).onclick=()=>{
  $('#cards').classList.toggle('list',id==='rows')
  for(const b of document.querySelectorAll('.workhead button'))b.setAttribute('aria-pressed',b.id===id)
  if(!still.matches)$('#cards').animate([{opacity:.45,transform:'translateY(10px)'},{}],350)
 }
}
$('.hero').onpointermove=e=>{
 if(still.matches||e.pointerType!=='mouse')return
 const r=e.currentTarget.getBoundingClientRect()
 $('.type').style.transform='translate('+((e.clientX-r.left)/r.width-.5)*12+'px,'+((e.clientY-r.top)/r.height-.5)*9+'px)'
}
$('.hero').onpointerleave=()=>$('.type').style.transform=''
const observer=new IntersectionObserver(items=>items.forEach(({target,isIntersecting})=>{
 if(isIntersecting&&!still.matches){target.animate([{opacity:.3,transform:'translateY(22px)'},{}],{duration:550,easing:'ease-out'});observer.unobserve(target)}
}))
document.querySelectorAll('.card,.spread').forEach(el=>observer.observe(el))
