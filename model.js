(()=>{
const btn=$('#dog'),canvas=$('canvas')
let yaw=-.49,start,drag=false,raf
btn.onpointerdown=e=>{start=[e.clientX,yaw];drag=false;btn.setPointerCapture(e.pointerId)}
btn.onpointermove=e=>{
 if(!start)return
 const dx=e.clientX-start[0]
 if(Math.abs(dx)>4)drag=true
 if(drag){yaw=start[1]-dx*.023;draw()}
}
btn.onlostpointercapture=()=>start=null
btn.onkeydown=e=>{if(e.key.startsWith('Arrow')){yaw+=e.key==='ArrowLeft'?-.3:.3;draw();e.preventDefault()}}
btn.onclick=e=>{
 if(drag&&e.detail)return
 if(still.matches){yaw+=.6;draw();return}
 canvas.animate([{transform:'translateY(0)'},{transform:'translateY(-17%) rotate(-6deg)'},{transform:'translateY(0)'}],{duration:510,easing:'ease-in-out'})
 cancelAnimationFrame(raf)
 const t=performance.now(),base=yaw
 function jump(now){
  if(start)return
  const f=Math.min(1,(now-t)/820)
  yaw=base+Math.PI*(1-Math.cos(f*Math.PI));draw()
  if(f<1)raf=requestAnimationFrame(jump)
 }
 raf=requestAnimationFrame(jump)
}
let render
function draw(){if(render)render();else canvas.style.transform='rotateY('+yaw+'rad)'}
if(!window.THREE||!canvas.getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:true}))return
const T=THREE,renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true})
renderer.setSize(640,640,false)
const scene=new T.Scene(),cam=new T.OrthographicCamera(-2,2,2,-2,.1,30),dog=new T.Group()
cam.position.set(0,1.45,9);cam.lookAt(0,0,0);scene.add(dog)
const material=new T.ShaderMaterial({
vertexShader:`varying vec3 n;void main(){n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
fragmentShader:`varying vec3 n;
void main(){
 vec3 N=normalize(n),r=reflect(vec3(0.,0.,-1.),N);
 float x=r.x,y=r.y,z=r.z;
 float h=y+.08*sin(5.*x+z);
 vec3 c=mix(vec3(.22,.18,.16),vec3(.86,.825,.79),smoothstep(.0,.42,-h));
 c=mix(c,mix(vec3(.32,.34,.4),vec3(.91),smoothstep(.0,.65,h)),smoothstep(-.06,.02,h));
 c*=.77+.23*cos(h*6.); c+=.19*smoothstep(.56,.91,-h); float a=atan(x,z);
 c*=1.-.8*smoothstep(.77,.83,cos(4.*a+.9))*smoothstep(-.38,.02,h)*(1.-smoothstep(.48,.68,h));
 c+=vec3(.75)*smoothstep(.86,.91,cos(5.*a-1.))*smoothstep(-.28,.18,h);
 c+=.26*pow(1.-N.z,3.);
 gl_FragColor=vec4(c,1.);
}`})
const sphere=new T.SphereGeometry(1,64,40)
function balloon(a,b,w){
 const A=new T.Vector3(...a),B=new T.Vector3(...b),dir=B.clone().sub(A)
 const mesh=new T.Mesh(sphere,material)
 mesh.position.lerpVectors(A,B,.5)
 mesh.scale.set(w,dir.length()/2+.055,w)
 mesh.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize())
 dog.add(mesh)
}
balloon([-.86,-.27,0],[.68,-.27,0],.39)
for(const k of [-1,1]){
 for(const x of [-.77,.64])balloon([x,-.22,.13*k],[x*1.32,-1.57,k*.38],.34)
 balloon([.88,.74,.1*k],[.51,1.58,.38*k],.275)
}
balloon([-.83,-.31,0],[-1.42,.64,0],.245)
balloon([.61,-.26,0],[.92,.79,0],.33)
balloon([.80,.74,0],[1.76,.84,0],.31)
balloon([1.76,.84,0],[1.84,.86,0],.098)
render=()=>{dog.rotation.y=yaw;renderer.render(scene,cam)}
draw()
canvas.style.background='none'
})()
