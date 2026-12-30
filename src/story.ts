import {Actor} from './actors'
import {camera} from './art'
import {dist,free,line,move,Point,route} from './nav'
import {doors} from './floor'
import {view} from './render'
import {fx,voice} from './audio'
export const tasks=[
 'Open your workstation  /  TASK-404',
 'Get coffee  /  02 · Coffee',
 'Join the meeting  /  03 · Sync',
 'Find the gold keycard on the Director’s desk  /  04',
 'Unlock Servers with the keycard  /  06',
 'Restore power  /  switch beside the server door',
 'Restart production  /  read the note by the breaker',
 'Close TASK-404 at your desk  /  west of Coffee',
 'RUN EAST  /  follow EXIT signs to the lifts'
]
export const times=['17:55','17:56','17:57','17:56','17:57','17:58','17:59','17:59','18:00']
const managerLines=["Just a quick sync.","Let's circle back.","Why is your status yellow?","We're a family here.","I need this by yesterday.","Can you stay a little longer?","You're not leaving already, are you?"]
const coffeeLines=["Bro, have you tried Linux?","Let me tell you about my startup idea.","So anyway, my crypto portfolio...","I could build this entire company in a weekend.","Actually, microservices are a mistake.","Have you heard about our lord and savior, Kubernetes?","I'll keep this really short."]
export const boss=new Actor(),guy=new Actor(true),staff=[new Actor(false,true),new Actor(false,true),new Actor(false,true)]
export const pos=camera.position,home={x:-12,z:4.88}
export const s={
 callAt:0,callUntil:0,hr:false,mode:'menu',step:0,time:0,sanity:100,energy:100,torch:false,crouch:false,
 talking:false,phones:false,jig:false,used:false,peace:0,toast:'',until:0,sub:'',subUntil:0,
 black:0,cut:'',timer:0,ending:'',night:false,red:false,hud:true,noise:0,coffeeAt:0,
 staminaLock:false,tab:false,seat:true,cutStart:0
}
export function alertMsg(text:string,d=4){s.toast=text;s.until=s.time+d;fx(700);fx(990,.32,.08,undefined,.12)}
export function say(text:string,actor:Actor){
 actor.speaking=s.time+1.5;s.sub=text;s.subUntil=s.time+3.1;voice(actor.pos,actor===boss?91:157)
}
export function advance(i:number){
 s.step=i
 if(i===1){s.sanity-=4;alertMsg('QUICK SYNC   /   17:57 — No end time\nAttendance: Mandatory',6)}
 if(i===2)alertMsg('Calendar   /   QUICK SYNC\n03 · Glass room   /   Join now')
 if(i===3){s.callAt=s.time+4;s.night=true;s.sanity-=9;s.peace=s.time+10;alertMsg('SEVERITY 1 INCIDENT\nProduction is down.\nAssigned to you.   /   F  Flashlight',8)}
 if(i===4)alertMsg('Access granted  /  Server floor')
 if(i===5)alertMsg('UPS offline  /  Check wall to your left inside')
 if(i===6){fx(-420,1,.6);alertMsg('Power restored  /  Verify the live node ID')}
 if(i===7)alertMsg('200 OK   /   Production restored\nReturn to your workstation.')
 if(i===8){s.callAt=s.callUntil=0;
 s.red=true;s.peace=0;chat=s.time+4;s.energy=100;s.staminaLock=false
 boss.place(-16,.6);boss.state='Chase';view(-12,1.63,.6,-Math.PI/2)
 say("You're not leaving already, are you?",boss);alertMsg('18:00   /   Shift over.   SHIFT to sprint.',3)
 }
}
export function checkpoint(){
 s.callAt=s.callUntil=0
 s.mode='play';s.energy=100;s.sanity=Math.max(65,s.sanity);s.peace=s.time+8;s.staminaLock=false;s.black=0
 s.crouch=false;s.talking=false;s.cut='';s.sub='';s.toast='';s.seat=s.step===0
 s.night=s.step>=3;s.red=s.step===8;s.tab=false
 if(s.step===0)view(-12,1.26,4.92,0,-.08)
 else if(s.step<=2)view(-12,1.63,2.53,-1.33)
 else if(s.step===3)view(5,1.63,-3,Math.PI)
 else if(s.step===4)view(12,1.63,.7,Math.PI)
 else if(s.step<7)view(12,1.63,3.3,Math.PI,-.12)
 else view(-12,1.63,4.97,0,-.25)
 for(const d of doors)d.b.open=d.x===12&&s.step>=5
 boss.place(s.night?-6:5,s.night?0:-8.57);boss.seated=!s.night;boss.state='Patrol'
 guy.place(-3.05,-7.42)
 if(s.step===8)advance(8)
}
export function cut(kind:string,duration:number){
 s.mode='cut';s.cut=kind;s.cutStart=s.time;s.timer=s.time+duration
 s.until=s.time;s.subUntil=s.time
 if(kind==='meeting'){boss.place(5,-8.57);boss.seated=true;view(5,1.64,-3.19,0);say("Just a quick sync.",boss)}
 if(kind==='caught'){say("Let's circle back.",boss);fx(56,1.6,.47,undefined,0,true)}
 if(kind==='lift'){s.sub='';s.toast='';view(17.53,1.65,0,Math.PI/2);boss.place(13.5,0,Math.PI/2);fx(1047,.9);fx(-280,2,.48)}
}
export function finish(kind:string){
 s.mode='end';s.ending=kind;s.black=0;s.red=false;s.talking=false
 if(kind==='PROMOTION'){s.night=false;view(14.86,1.42,-8.2,Math.PI,-.045);doors[0].b.open=true;staff[0].place(14,0,Math.PI)}
 if(kind==='OUT OF OFFICE'){fx(760);fx(930,.3,.1,undefined,.18)}
}
export function sequence(){
 const n=s.time-s.cutStart
 if(s.cut==='meeting'){
 s.black=n>2.65&&n<4.4?1:0
 if(n>3&&!s.night){s.night=true;boss.seated=false;boss.place(-10,0,Math.PI/2);boss.state='Suspicious';boss.frozen=false;guy.place(-4,-4);s.talking=false}
 }else if(s.cut==='caught'){
 const a=Math.atan2(pos.x-boss.pos.x,pos.z-boss.pos.z)
 camera.rotation.set(.31,a,0);boss.root.rotation.y=a;s.black=n>1.06?1:0
 }else if(s.cut==='lift'){
 boss.pos.x=Math.min(16.99,13.5+n*1.6);boss.walk=n*6;s.black=n>2.55?1:0
 }
 if(s.time<s.timer)return
 if(s.cut==='meeting'){s.mode='play';advance(3)}
 else if(s.cut==='lift')finish('OUT OF OFFICE')
 else if(s.step===8)finish('PROMOTION')
 else{const sanity=s.sanity-16;checkpoint();s.sanity=sanity;alertMsg('MANDATORY 1:1   /   −16 sanity\nCheckpoint restored.')}
}
let stateAt=0,lastSeen:Point={x:0,z:0},patrol=0,chat=0,coffeeIndex=0,shouted=false
function state(v:string){if(boss.state!==v){boss.state=v;stateAt=s.time;boss.next=0}}
const waypoints=[{x:14,z:0},{x:4,z:0},{x:-14,z:1},{x:-6,z:6},{x:5,z:-3}]
export function quickCall(accept:boolean){
 if(s.callUntil<=s.time||s.mode!=='play')return
 s.callUntil=0
 if(accept){say("Just a quick sync.",boss);return}
 lastSeen={x:pos.x,z:pos.z}
 s.peace=0
 if(boss.state!=='Chase'){state('Investigate');stateAt=s.time}
 alertMsg('Call declined. Your location was shared.',2)
}
export function ai(dt:number){
 if(s.callAt&&s.time>=s.callAt){
 s.callAt=0;s.callUntil=s.time+7
 for(const delay of [0,.16,1.4,1.56])fx(610,.24,.1,undefined,delay)
 }
 const t=s.time,d=dist(pos,boss.pos),c=dist(pos,guy.pos)
 if(s.talking){
 if(s.phones||c>19||guy.pos.x>0&&guy.pos.x<10&&guy.pos.z<-2.3||doors.some(o=>!o.b.open&&Math.abs(pos.x-o.x)<4&&pos.z*o.z>4&&guy.pos.z*o.z<4)){
 s.talking=false;alertMsg('Conversation muted.')
 }else{
 if(c>1.25)guy.follow(pos,2.28,dt,t)
 else guy.root.rotation.y=Math.atan2(pos.x-guy.pos.x,pos.z-guy.pos.z)
 s.sanity-=dt*Math.max(.2,2.25-c*.35)
 if(s.night&&!shouted&&Math.abs(pos.z)<2&&pos.x>-2){
 say("WAIT! I HAVEN'T TOLD YOU ABOUT MY STARTUP IDEA YET!",guy);shouted=true;s.coffeeAt=t+4
 }else if(t>s.coffeeAt){say(coffeeLines[coffeeIndex++%coffeeLines.length],guy);s.coffeeAt=t+4.7}
 }
 }
 if(!s.night)return
 if(!shouted&&!s.phones&&s.step===3&&Math.abs(pos.z)<2){s.talking=true;guy.place(.8,0)}
 const seen=d<(s.crouch?6:14)&&line(boss.pos,pos,s.crouch?.79:1.55)
 const final=s.step===8,age=t-stateAt
 if(s.peace===Infinity)return
 if(t<s.peace){if(s.step===3&&s.callAt>t&&d>7&&boss.state==='Suspicious')return;state('Return');if(d<7)boss.follow({x:boss.pos.x>0?-14:14,z:0},1.6,dt,t);return}
 if(seen||final&&line(boss.pos,pos,1.55)){
 lastSeen={x:pos.x,z:pos.z}
 if(boss.state!=='Chase'&&boss.state!=='Suspicious'){boss.root.rotation.y=Math.atan2(pos.x-boss.pos.x,pos.z-boss.pos.z);state('Suspicious');say('Got a minute?',boss);return}
 if(final||boss.state==='Suspicious'&&age>1.6)state('Chase')
 }else if(boss.state==='Suspicious'||boss.state==='Chase'&&age>.5)state('Search')
 else if(t<s.noise&&d<10){state('Investigate');lastSeen={x:pos.x,z:pos.z}}
 if(boss.state==='Suspicious')return
 if(boss.state==='Chase'){
 if(!s.hr){s.hr=true;alertMsg('HR   /   People Operations\nYour mental health is our top priority.',3.5)}
 if(d<1.13&&line(boss.pos,pos,.65)){cut('caught',1.85);return}
 s.sanity-=dt*1.35
 if(t>chat){say(managerLines[Math.floor(t)%managerLines.length],boss);chat=t+6}
 boss.follow(pos,final?4.65:Math.min(3.21,1.95+age*.16),dt,t)
 }else if(['Investigate','Search'].includes(boss.state)){
 if(age>5||dist(boss.pos,lastSeen)<.6)state('Return')
 else boss.follow(lastSeen,1.65,dt,t)
 }else if(boss.state==='Idle'){if(age>1.4)state('Patrol')}
 else{
 const goal=waypoints[patrol]
 if(dist(boss.pos,goal)<.65||age>23){patrol=(patrol+1)%waypoints.length;state('Idle')}
 else boss.follow(goal,1.33,dt,t)
 }
 if(t%(boss.state==='Chase'?.33:.55)<dt)fx(-260,.28,boss.state==='Chase'?.87:.5,boss.pos)
}
export const interactables=[
 [-12,4.56,'Workstation'],[-4,-8.45,'Brew coffee'],[14,-6.38,'Security keycard'],[14.55,2.6,'Restore power'],
 [10,7.24,'Restart PROD 01'],[13,7.24,'Restart PROD 02'],[16,7.24,'Restart PROD 03'],
 [17.48,0,'Call elevator'],[-15.27,4.6,'Noise-cancelling headphones'],[6.7,4.05,'Mouse jiggler'],
 ...doors.map(d=>[d.x,d.z,'Door'])
] as [number,number,string][]
export function focus(){
 let best=-1,score=0
 interactables.forEach(([x,z],i)=>{
 if(i===2&&s.step>=4||i===8&&s.phones||i===9&&(s.jig||s.used))return
 const d=dist(pos,{x,z}),a=camera.rotation.y
 const aim=(-(x-pos.x)*Math.sin(a)-(z-pos.z)*Math.cos(a))/(d+.001)
 const q=(d<.62?1:aim)-d*.12
 if(d>2.12||q<.36||q<score)return
 const near=Math.max(0,1-(i>=10?.2:.07)/d)
 if(!line(pos,{x:pos.x+(x-pos.x)*near,z:pos.z+(z-pos.z)*near},1.5))return
 best=i;score=q
 })
 return best
}
export function use(i:number){
 if(i<0)return
 fx(-900,.12,.19)
 if(i>=10){
 const door=doors[i-10]
 if(door.x===12&&s.step<4)return alertMsg('RESTRICTED   /   Director keycard required')
 if([pos,boss.pos,guy.pos].some(p=>Math.abs(p.x-door.x)<1.33&&Math.abs(p.z-door.z)<.43))return alertMsg('Door blocked  /  Step back',2)
 door.b.open=!door.b.open;fx(-240,.55,.44,door);fx(-2800,.12,.17,door);fx(137,.16,.09,door,.11,true)
 if(door.x===12&&s.step===4)advance(5)
 return
 }
 if(i===0){
 if(s.step===8)return
 s.mode='pc';s.peace=s.time+9;view(-12,1.26,4.92,0,-.08);s.seat=true
 }else if(i===1){
 if(!s.step)return alertMsg('Complete your ticket first.')
 fx(-750,1.5,.5,guy.pos);for(let n=0;n<12;n++)fx(-1600-n*70,.21,.17,{x:-4,z:-8.5},n*.1);s.energy=100;s.staminaLock=false;s.talking=!s.phones;s.coffeeAt=0
 if(s.step===1){advance(2);boss.place(5,-8.57);boss.seated=true}
 }else if(i===2){
 if(s.step===3)advance(4);else alertMsg('Property of the Director.')
 }else if(i===3){
 if(s.step===5)advance(6);else alertMsg('Check your tasks.')
 }else if(i>=4&&i<=6){
 if(s.step!==6)return alertMsg(s.step>=7?'All systems operational.':'No power.')
 if(i===5)advance(7)
 else{s.sanity-=7;s.noise=s.time+3;alertMsg('Wrong node.  −7 sanity\nRead the yellow note by the switch.')}
 }else if(i===7){
 if(s.step===8)cut('lift',3.3);else alertMsg('Lift access begins at 18:00.')
 }else if(i===8){s.phones=true;s.talking=false;alertMsg('Headphones on  /  Small talk disabled.')}
 else{s.jig=true;alertMsg('Press J to fake activity for 14 seconds.')}
}
export const debugNav={free,line,route,move}
