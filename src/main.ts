import './style.css'
import {monitor,haunted} from './props'
import {pickups,clock} from './floor'
import {times} from './story'
import {camera,scene,part,steel,paint,rnd,label} from './art'
import {draw,view,renderer,resize} from './render'
import {doors,lighting,lifts} from './floor'
import {dist,move} from './nav'
import {quickCall,s,boss,guy,staff,pos,ai,focus,use,sequence,cut,finish,alertMsg,checkpoint,home} from './story'
import {ui,settings,lock,leave} from './ui'
import {audio,fx,ambience} from './audio'
import {director,reel,trailer,cinema,recording} from './capture'
import * as T from 'three'
const keys=new Set<string>()
let vx=0,vz=0,bob=0,nextStep=0
const canvas=renderer.domElement
onresize=()=>resize(settings.quality)
canvas.onclick=()=>{if(trailer)return;audio();if(s.mode==='play')lock()}
onmousemove=e=>{
 if(s.mode!=='play'||!document.pointerLockElement&&!e.buttons)return
 camera.rotation.y-=e.movementX*.002*settings.sensitivity
 camera.rotation.x=T.MathUtils.clamp(camera.rotation.x-e.movementY*.002*settings.sensitivity,-1.45,1.45)
}
onkeyup=e=>{keys.delete(e.code);if(e.code==='Tab')s.tab=false}
function pause(){keys.clear();s.tab=false;if(s.mode==='play')s.mode='pause'}
onblur=()=>{if(!cinema)pause()}
document.onpointerlockchange=()=>{if(!document.pointerLockElement&&s.mode==='play'&&!cinema)pause()}
onkeydown=e=>{
 if(e.code==='Tab')e.preventDefault()
 if(e.repeat)return
 const k=e.code
 if(k==='Escape'){
 if(s.mode==='pause'){s.mode='play';lock()}
 else if(s.mode==='pc')leave()
 else pause()
 return
 }
 if(s.mode!=='play')return
 if(k==='KeyY'||k==='KeyN'&&s.callUntil>s.time){quickCall(k==='KeyY');return}
 keys.add(k);director(k)
 if(k==='Tab')s.tab=true
 if(k==='KeyE')use(focus())
 if(k==='KeyF'){s.torch=!s.torch;fx(-1300,.09)}
 if(k==='KeyC')s.crouch=!s.crouch
 if(k==='KeyJ'&&s.jig){s.jig=false;s.used=true;s.peace=s.time+14;alertMsg('Status: Active  /  14 seconds')}
}
const held=(k:string)=>+keys.has(k)
function play(dt:number){
 const t=s.time
 camera.rotation.y+=(held('ArrowLeft')-held('ArrowRight'))*dt*2
 camera.rotation.x=T.MathUtils.clamp(camera.rotation.x+(held('ArrowUp')-held('ArrowDown'))*dt,-1.45,1.45)
 const x=held('KeyD')-held('KeyA'),z=held('KeyS')-held('KeyW'),a=camera.rotation.y,len=Math.hypot(x,z)
 if(len)s.seat=false
 const sprint=len&&!s.crouch&&!s.staminaLock&&(held('ShiftLeft')||held('ShiftRight'))
 if(sprint){s.energy=Math.max(0,s.energy-dt*11);s.noise=t+.3;if(!s.energy)s.staminaLock=true}
 else{s.energy=Math.min(100,s.energy+dt*7);if(s.energy>19)s.staminaLock=false}
 const speed=(s.crouch?1.39:sprint?5.8:3.05)/Math.max(1,len)
 const smooth=1-Math.exp(-dt*17)
 vx+=((x*Math.cos(a)+z*Math.sin(a))*speed-vx)*smooth
 vz+=((z*Math.cos(a)-x*Math.sin(a))*speed-vz)*smooth
 move(pos,vx*dt,vz*dt)
 if(len){
 bob+=dt*(sprint?14:9)
 if(t>nextStep){fx(-380-Math.random()*155,.18,s.crouch?.09:.27);nextStep=t+(sprint?.26:.42)}
 }
 if(!cinema&&s.step===7&&dist(pos,home)<4&&s.until<t&&s.toast!=='Your orange lamp  /  Workstation 404')alertMsg('Your orange lamp  /  Workstation 404',2)
 pos.y+=((s.crouch?.92:s.seat?1.26:1.64)+(len&&!settings.reduced?.026*Math.sin(bob):0)-pos.y)*smooth
 if(s.step===2&&pos.z<-2.6&&pos.x>0&&pos.x<10){cut('meeting',5);return}
 ai(dt)
 if(s.sanity<=0)finish('BURNOUT')
 if(s.sanity<35&&t%15<dt)alertMsg('New invitation  /  Exit interview\nYesterday at 26:00')
}
const grain=paint(c=>{for(let i=0;i<10000;i++){c.fillStyle=rnd()>.5?'#ffffff08':'#0000000c';c.fillRect(rnd()*160,rnd()*160,1,1)}},160,160)
document.getElementById('film')!.style.backgroundImage='radial-gradient(ellipse,transparent 30%,#010610ab 110%),url('+grain.image.toDataURL()+')'
grain.dispose()
const dust=new T.BufferGeometry()
dust.setAttribute('position',new T.Float32BufferAttribute(Array.from({length:1100},()=>[(rnd()-.5)*36,rnd()*3.2,(rnd()-.5)*20]).flat(),3))
const motes=new T.Points(dust,new T.PointsMaterial({color:'#fff6d8',size:.013,transparent:true,opacity:.35}));scene.add(motes)
const lastDoor=[-1,1].map(k=>part(17.23,1.5,k,.09,3,2,steel,scene))
const clocks=times.concat('17:66').map(t=>label(t,'#0c1820','#f59062',104,168))
const original=monitor.material
const completed=label('TASK-404|✓   Complete','#126756','#eaffea',54,290)
const reopened=label('TASK-404|Requirements have changed.|Ticket reopened.','#10303c','#ffdaab',32,290)
const done=label('TASK-404   /   RESOLVED|Close ticket   →','#144545','#c0ffdd',38,290)
let last=performance.now(),start=0
function frame(now:number,seek?:number){
 const dt=Math.max(.001,Math.min(.05,(now-last)/1000));last=now
 if(!start)start=now
 if(s.mode!=='pause')s.time+=dt
 const elapsed=seek??(now-start)/1000
 if(trailer)s.time=elapsed
 const t=s.time
 if(trailer){ui();reel(elapsed)}
 else if(s.mode==='menu'){s.night=true;view(-15.15,1.51,1.27,-1.18+(settings.reduced?0:.048*Math.sin(t*.21)),-.045)}
 else if(s.mode==='play')play(dt)
 else if(s.mode==='cut')sequence()
 else if(s.mode==='pc'||s.mode==='pause'){vx=vz=0;keys.clear()}
 const promo=s.mode==='end'&&s.ending==='PROMOTION'
 const lift=!trailer&&s.cut==='lift'&&['cut','end'].includes(s.mode)
 const progress=trailer?(elapsed-21)/2:(t-s.cutStart)/2.5
 lastDoor.forEach((v,i)=>{v.visible=lift;v.position.z=(i?1:-1)*(1+1.6*Math.max(0,1-progress))})
 lifts.forEach(o=>o.visible=!lift)
 for(const door of doors)door.mesh.position.y+=(door.b.open?4-door.mesh.position.y:1.3-door.mesh.position.y)*Math.min(1,dt*10)
 boss.root.visible=s.mode!=='menu'&&s.mode!=='end'&&(s.night||s.step===2||cinema||trailer)
 guy.root.visible=s.mode!=='menu'&&s.mode!=='end'&&(!s.night||s.talking||cinema||trailer)
 const chasing=boss.state==='Chase'||lift||s.red
 boss.pose(trailer&&t>=12&&t<15?13:t,pos,chasing,dt,trailer);guy.pose(t,pos,false,dt,trailer)
 staff.forEach((v,i)=>{
 v.root.visible=promo?i===0:!s.night
 if(!promo){v.place([-8,-16,-12][i],[5,8.7,-7][i],Math.PI);v.seated=true}
 else v.seated=false
 v.pose(t+i,pos)
 })
 if(lift){boss.arms[0].rotation.x=-1.73;boss.arms[0].rotation.z=.22;boss.arms[1].rotation.x=-.25}
 pickups[0].visible=s.step<4;pickups[1].visible=!s.jig&&!s.used
 clock.material=clocks[s.sanity<35?9:s.step]
 haunted.visible=!s.night||dist(pos,haunted.position)<3.8
 monitor.material=trailer&&elapsed>=2.16&&elapsed<3?completed:s.step===7?done:s.step>0||trailer&&elapsed>=3?reopened:original
 lighting(t,s.night,s.red,s.torch,settings.steady)
 ;(motes.material as T.PointsMaterial).opacity=s.torch?.68:.27
 motes.position.y=Math.sin(t*.36)*.12
 const low=s.sanity<35&&!settings.reduced
 canvas.style.filter=!trailer&&!settings.steady&&s.night&&t%13<.15?'brightness(.64)':low?'saturate(.6)':''
 canvas.style.transform=low?'scale(1.025) skewX('+Math.sin(t*2)*.7+'deg)':''
 ambience(t,dt,s.night,chasing,low,s.black===1||s.mode==='pause')
 ui();draw();if(!recording)requestAnimationFrame(frame)
}
if(recording){Object.assign(window,{seek:(t:number)=>frame(1000+t*1000,t)});frame(1000,0)}
else requestAnimationFrame(frame)
