import * as T from 'three'
import {paint,rnd,part as p,glow,steel,black,scene} from './art'
import {obstacles} from './nav'

// Rasterize stationary footprints once. Blur in metres, then sample in world space.
export function bakeAO(){
 const map=paint(c=>{
 c.fillStyle='white';c.fillRect(0,0,1152,640)
 for(const width of [14,4]){
 c.shadowBlur=width;c.shadowColor=width===14?'#0009':'#0008'
 c.fillStyle='#0007'
 for(const o of obstacles){
 if(o.d===.13)continue
 c.fillRect((18+o.x-o.w/2)*32,(10+o.z-o.d/2)*32,o.w*32,o.d*32)
 }
 }
 },1152,640)
 map.flipY=false
 return map
}
export function grain(color:string,wood=false){
 const map=paint(c=>{
 c.fillStyle=color;c.fillRect(0,0,512,256)
 for(let i=0;i<5300;i++){
 const x=rnd()*512,y=rnd()*256
 c.strokeStyle=rnd()>.45?'#29140a12':'#fff6df13';c.lineWidth=.6
 c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+20,y+(wood?2:0),x+100*rnd(),y+(wood?Math.sin(y*.18)*3:0));c.stroke()
 }
 },512,256)
 return new T.MeshPhongMaterial({map,shininess:wood?16:56,specular:wood?0x171310:0x57595c})
}
export function glazing(){
 const grime=paint(c=>{
 for(let i=0;i<120;i++){c.fillStyle='#ccffff12';c.fillRect(rnd()*512,0,rnd()*2,512)}
 for(let j=0;j<7;j++){
 c.save();c.translate(rnd()*512,190+rnd()*150);c.rotate(rnd())
 for(let i=1;i<12;i++){c.strokeStyle='#ffffff36';c.beginPath();c.ellipse(0,0,i*.8,i*1.35,0,0,5);c.stroke()}
 c.restore()
 }
 })
 return new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{grime:{value:grime}},
 vertexShader:`varying vec3 P;varying vec2 v;
 void main(){v=uv;vec4 q=modelMatrix*instanceMatrix*vec4(position,1.);P=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,
 fragmentShader:`varying vec3 P;varying vec2 v;uniform sampler2D grime;
 void main(){
 vec3 eye=normalize(P-cameraPosition);float fres=pow(1.-abs(eye.z),3.);
 vec2 at=P.xz+vec2(eye.x,-eye.z)*(3.31-P.y)/max(.01,eye.y);
 vec2 d=abs(mod(at+2.,4.)-2.);
 float ref=step(.02,eye.y)*(1.-smoothstep(.76,1.,d.x))*(1.-smoothstep(.13,.29,d.y));
 float mist=texture2D(grime,v).a;
 gl_FragColor=vec4(.48,.78,.85,.063+.165*fres+.22*ref+.28*mist);
 }`})
}
const beacons=glow('#ff4437'),traffic:T.Mesh[]=[]
export function skyline(s:number,city:T.Material){
 for(let i=-11;i<12;i++){
 const x=i*4.3,z=s*(17+rnd()*11),h=9+rnd()*10,w=2+rnd()*2.2
 p(x,h/2-11,z,w,h,4,city)
 p(x,h-10.69,z,w*.64,.6,2.4,black)
 if(i%2){
 p(x,h-9.85,z,.068,1.4,.07,steel)
 p(x,h-9.13,z,.13,.14,.13,beacons)
 }
 }
 for(let i=0;i<12;i++)traffic.push(p(i-6,-1.62,s*(13+i%2),.18,.047,.07,glow(i%2?'#ff4726':'#fff7da'),scene))
 const beam=paint(c=>{
 const g=c.createLinearGradient(0,0,0,256);g.addColorStop(0,'#ffb46532');g.addColorStop(1,'#ffddac00')
 c.fillStyle=g;c.fillRect(0,0,256,256)
 const fade=c.createLinearGradient(0,0,256,0);fade.addColorStop(0,'transparent');fade.addColorStop(.5,'#ffffffaa');fade.addColorStop(1,'transparent');c.globalCompositeOperation='destination-in';c.fillStyle=fade;c.fillRect(0,0,256,256)
 },256,256)
 const mat=new T.MeshBasicMaterial({map:beam,transparent:true,depthWrite:false,blending:T.AdditiveBlending})
 shafts.push(mat)
 for(let x=-16;x<=16;x+=4)p(x,1.68,s*8.15,3.86,.008,4.7,mat,undefined,0,-s*.69)
}
const shafts:T.MeshBasicMaterial[]=[]
export function weather(t:number,night:boolean){
 beacons.color.setScalar(.2+.8*Math.pow(Math.sin(t*1.55),8));beacons.color.g*=.06;beacons.color.b*=.03
 traffic.forEach((v,i)=>v.position.x=((t*2+i*3.23)%36-18)*(i%2?1:-1))
 shafts.forEach(m=>m.visible=!night)
}
