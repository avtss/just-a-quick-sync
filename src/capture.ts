import {view} from './render'
import {s,boss,guy,staff,checkpoint,advance,pos,alertMsg,cut,debugNav,focus,finish,ai} from './story'
import {doors} from './floor'
import {overlay,title,queue} from './ui'
import {trailerSound} from './audio'
import {camera} from './art'
const query=new URLSearchParams(location.search)
export const cinema=query.get('cinematic')==='1',trailer=query.get('trailer')==='1'
const scenes=[[ -12,1.26,4.92,0,-.08],[-14,1.6,1,-2.33],[-4,1.63,-4.43,0], [5,1.61,-3,0],[14,1.65,-4,0],[13,1.62,4.18,Math.PI],[14,1.67,0,1.57],[11.12,1.99,0,1.57,.23],[14,1.6,0,-1.57],[4,1.6,4,Math.PI]]
export function sceneAt(i:number){
 const [x,y,z,a,b]=scenes[i];view(x,y,z,a,b)
 s.seat=i===0;s.night=i>=5;s.red=false;s.torch=false;s.talking=false;s.peace=Infinity;s.black=0
 boss.place(10,0,Math.PI/2);boss.state='Idle';boss.seated=false;guy.place(-3,-6)
}
if(cinema){
 checkpoint();sceneAt(1);s.hud=false
 Object.assign(window,{game:{s,boss,guy,staff,view,doors,checkpoint,advance,focus,finish,cut,ai,camera,...debugNav}})
}
export const recording=trailer&&query.get('record')==='1'
if(trailer){
 s.mode='trailer';s.hud=false
 document.body.classList.add('reel')
 const mix=trailerSound()
 if(recording)Object.assign(window,{mix})
 else document.addEventListener('click',async()=>{
 const ac=new AudioContext();await ac.resume()
 const player=ac.createBufferSource();player.buffer=await mix;player.connect(ac.destination)
 if(s.time<25)player.start(0,s.time)
 },{once:true})
}
let previous=1
export function director(k:string){
 if(!cinema)return
 if(/^Digit/.test(k)||k==='KeyR'){sceneAt(k==='KeyR'?previous:previous=+k.slice(-1))}
 if(k==='KeyH')s.hud=!s.hud
 if(k==='KeyN')s.night=!s.night
 if(k==='KeyL')s.red=!s.red
 if(k==='KeyB')s.black=1-s.black
 const a=camera.rotation.y
 if(k==='KeyM'||k==='KeyP'){
 boss.place(pos.x-4*Math.sin(a),pos.z-4*Math.cos(a),a)
 boss.seated=false
 if(k==='KeyP'){s.night=true;boss.state='Chase';s.peace=0}
 }
 if(k==='KeyG'){guy.place(pos.x-3*Math.sin(a),pos.z-3*Math.cos(a),a);s.talking=true}
}
const subtitle=(text:string)=>'<div class="caption">'+text+'</div>'
let previousCopy=''
export function reel(t:number){
 const half=Math.PI/2
 let copy=''
 s.night=t>=12;s.red=t>=15&&t<20;s.torch=false
 s.black=t>=12&&t<12.83?1:t>=22.55&&t<23?Math.min(1,(t-22.55)*4):0
 boss.place(10,0,half);guy.place(-3,-7.42)
 boss.walk=guy.walk=0
 if(t<3){
 view(-12,1.26,5.17-.182*t,0,-.076)
 copy='<div class="stamp">FRIDAY &nbsp; / &nbsp; 17:55</div>'+subtitle(t<2.16?'One last ticket.':'✓  TASK-404 complete')
 }else if(t<6){
 view(-12,1.26,4.66-.04*(t-3),0,-.075)
 copy='<div class="incoming"><small>◢ &nbsp; TASKWELL WORKSPACE &nbsp; / &nbsp; ASSIGNED TO YOU</small>'+queue.slice(1,2+Math.floor((t-3)/.54)).map((q,i)=>'<div><b>TASK-'+(405+i)+'</b>'+q+'</div>').join('')+'</div>'
 }else if(t<9){
 view(-14+(t-6)*.55,1.52,1,-2.36+.08*(t-6),-.06)
 copy='<div class="ring"><small>● &nbsp; MANAGER &nbsp; / &nbsp; QUICK CALL</small><strong>Got a minute?</strong></div>'
 }else if(t<12){
 const u=t-9
 view(-4+.08*u,1.49,-3.45+.13*u,0,-.08+.05*u)
 guy.place(-3.78,-7.18+u*.995);guy.walk=u*6.4;guy.speaking=12
 copy=subtitle('“Wait! I haven’t told you about my startup idea yet!”')
 }else if(t<15){
 view(14-(t-12)*.63,1.54,0,half,.035);boss.place(5,0,half)
 }else if(t<20){
 const u=t-15
 view(-4+u*3.48,1.52+.049*Math.sin(14*u),.14*Math.sin(u*3),half+.035*Math.sin(u*4),.065)
 boss.place(-12+u*4.62,0,half);boss.walk=u*13
 if(u>1.3&&u<4.4)copy='<div class="hr">HR &nbsp; / &nbsp; Your mental health is our top priority.</div>'
 }else if(t<23){
 view(10.8-.069*(t-20),2.025,0,half,.09)
 if(t>20.3)copy=subtitle('“Just a quick sync.”')
 }else copy='<div class="menu" style="background:#040911">'+title+'</div>'
 if(previousCopy!==copy){overlay.innerHTML=copy;previousCopy=copy}
}
