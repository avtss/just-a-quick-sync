import * as T from 'three'
import {label,part as p,black,paper,steel,shadow,scene,glow} from './art'
import {Point,dist,move,line,route} from './nav'
function group(parent:T.Object3D,x=0,y=0,z=0){
 const o=new T.Group();o.position.set(x,y,z);parent.add(o);return o
}
function form(parent:T.Object3D,color:string,profile:number[][],depth:number){
 const geo=new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),18)
 const o=new T.Mesh(geo,new T.MeshLambertMaterial({color,side:T.DoubleSide}));o.scale.z=depth;parent.add(o);return o
}
export class Actor{
 root=group(scene);body=group(this.root);head=group(this.body,0,2.095,.043)
 knees:T.Group[]=[];stride=0;lastWalk=0;attack=0;frozen=false
 arms:T.Group[]=[];legs:T.Group[]=[];elbows:T.Group[]=[]
 eyes:T.Mesh[]=[];digits:T.Mesh[]=[];tie=group(this.body,0,1.8,.192)
 mouth=group(this.head,0,-.088,.12);speaking=0
 pos=this.root.position
 state='Idle';path:Point[]=[];next=0;walk=0;seated=false
 constructor(public coffee=false,extra=false){
 const b=this.body,h=this.head,suit=coffee?'#813927':extra?'#586b75':'#111624',skin=coffee?'#d9aa87':'#e0cbbc'
 shadow(0,0,1.65,1.35,this.root)
 form(b,suit,coffee?[[0,1],[.24,1],[.28,1.17],[.275,1.54],[.31,1.7],[.25,1.84],[0,1.89]]:[[0,1],[.202,1],[.155,1.34],[.255,1.68],[.287,1.795],[.081,1.88],[0,1.88]],.62)
 p(0,1.9,0,.136,.26,.134,skin,b,3)
 
 if(coffee){
 p(0,1.816,-.151,.68,.39,.45,'#662d23',b,2)
 p(0,1.22,.14,.4,.21,.115,'#692d21',b,1)
 }else{
 p(0,1.685,.151,.213,.38,.052,paper,b,2)
 p(0,-.24,0,.063,.52,.028,'#ae1422',this.tie,1)
 for(const s of [-1,1]){
 p(.063*s,1.798,.178,.08,.14,.017,paper,b,1,0,0,-s*.55)
 p(.148*s,1.735,.164,.118,.185,.029,'#293040',b,1,0,0,-s*.63)
 }
 for(let i=0;i<3;i++)p(.043,1.25-i*.093,.118,.021,.021,.02,steel,b,2)
 p(0,1.817,.19,.082,.084,.04,'#c11321',b,1,0,0,.76)
 }
 for(const s of [-1,1]){
 p(s*.117,1.62,.17,coffee?.018:.097,.48,.034,coffee?'#213036':'#222837',b,1,0,0,-s*.34)
 if(coffee)p(s*.091,1.644,.18,.011,.44,.012,paper,b,3)
 const arm=group(b,s*.254,1.747);this.arms.push(arm)
 const w=coffee?.216:.119
 p(0,-.254,0,w,.66,w,suit,arm,2,0,0,s*.074)
 const e=group(arm,s*.034,-.525);this.elbows.push(e)
 p(0,-.237,0,w*.84,.566,w*.89,suit,e,2)
 p(0,-.474,0,.085,.064,.092,paper,e,3)
 p(0,-.55,0,.085,.154,.068,skin,e,2)
 for(let j=0;j<5;j++){
 const finger=p((j-2)*.018,-.621+Math.abs(j-2)*.011,.013,.018,.091,.022,skin,e,2,-.18,0,(j-2)*.072)
 this.digits.push(p(0,-.61,.39,.86,.54,.91,skin,finger,2,-.24))
 }
 if(coffee&&s===1){
 p(0,-.647,.237,.256,.015,.256,'#f1c15f',e,3,1.44)
 p(0,-.631,.114,.245,.254,.245,'#e9b64d',e,3,1.44)
 const handle=new T.Mesh(new T.TorusGeometry(.074,.014,6,20),new T.MeshPhongMaterial({color:'#e9b64d'}))
 handle.rotation.x=1.44;handle.position.set(-.128,-.623,.119);e.add(handle)
 p(0,-.649,.246,.221,.009,.221,black,e,3,1.44)
 p(0,-.754,.114,.137,.081,.009,label('404','#421a10','#ffe8b5',125,220),e,0,1.44)
 }
 const leg=group(b,s*.097,1.09);this.legs.push(leg)
 p(0,-.285,0,.16,.71,.18,black,leg,2)
 const knee=group(leg,0,-.54);this.knees.push(knee)
 p(0,-.225,0,.129,.55,.137,black,knee,3)
 p(0,-.527,.06,.153,.045,.337,black,knee,1)
 p(0,-.47,.058,.148,.13,.32,'#090d15',knee,1)
 }
 if(coffee)p(.055,1.415,.192,.15,.014,.025,black,b,0,0,0,.09)
 p(.137,1.47,.177,.11,.15,.01,paper,b,0,0,0,.1)
 p(.136,1.51,.185,.103,.038,.007,'#296471',b)
 p(.144,1.437,.202,.095,.044,.008,label(coffee?'DEV':'DIRECTOR','#e4dfd4','#1a2636',72,200),b)
 p(.121,1.449,.185,.043,.05,.007,steel,b)
 form(h,skin,[[0,-.19],[.068,-.177],[.115,-.109],[.155,.017],[.149,.119],[.11,.171],[0,.188]],.89)
 p(0,.108,-.038,.331,.197,.306,'#201e23',h,2,.22)
 p(0,.135,.048,.314,.117,.192,'#29222a',h,2,0,0,-.18)
 for(const s of [-1,1]){
 p(.148*s,-.013,0,.048,.095,.047,skin,h,2)
 p(.062*s,.014,.12,.099,.063,.035,'#584449',h,2,0,s*.35,s*.14)
 p(.062*s,.013,.127,.082,.044,.035,'#0c0811',h,2,0,s*.35)
 this.eyes.push(p(.058*s,.014,.146,.011,.012,.006,glow('#ffe4ac'),h,2))
 if(coffee){
 p(.062*s,-.013,.126,.094,.018,.021,'#a47358',h,2)
 const rim=new T.Mesh(new T.TorusGeometry(.056,.006,6,24),new T.MeshPhongMaterial({color:0x222029}))
 rim.position.set(s*.065,.012,.157);h.add(rim)
 }
 p(.064*s,.059,.127,.102,.018,.022,'#382631',h,2,0,s*.37,s*.2)
 }
 p(0,-.022,.135,.041,.087,.055,skin,h,2,-.29)
 if(coffee){
 h.scale.set(1.28,.97,1.14);h.position.z=.087
 p(0,.019,.157,.032,.01,.011,black,h)
 p(0,0,0,.091,.031,.017,'#411d1b',this.mouth,2)
 p(0,.014,0,.077,.009,.021,paper,this.mouth,2)
 for(let i=-6;i<=6;i++){
 p(i*.023,.154+.022*Math.sin(i*5),.054,.073,.124+Math.cos(i)*.035,.17,'#382521',h,2,-.39,i*.11,Math.sin(i*4)*.65)
 for(let j=0;j<3;j++)p(i*.015,-.116-j*.013+Math.abs(i)*.005,.101-i*i*.00088-j*.003,.006,.014,.007,'#755245',h,2)
 }
 }else{
 for(let i=-4;i<=4;i++)p(i*.032,.154,.047,.067,.088,.173,'#201e23',h,2,.19,i*.088,-.4)
 }
 if(!coffee)for(let i=-12;i<=12;i++){
 const u=i/12,y=-.103+.055*u*u,z=.105-.036*u*u
 p(.108*u,y,z,.021,.048-.039*u*u,.028,'#270e17',h,2,0,u*.5,u*.7)
 p(.108*u,y+.006,z+.015,.009,.021-.018*u*u,.009,'#efe5c3',h,1,0,u*.5,u*.65)
 }
 if(coffee||extra)this.root.scale.setScalar(.85)
 }
 place(x:number,z:number,yaw=0){this.pos.set(x,0,z);this.root.rotation.y=yaw;this.path=[];this.next=0}
 follow(goal:Point,speed:number,dt:number,t:number){
 if(t>=this.next){this.path=route(this.pos,goal);this.next=t+.45}
 while(this.path.length&&dist(this.pos,this.path[0])<.17)this.path.shift()
 const g=line(this.pos,goal,0,.29)?goal:this.path[0]
 if(!g)return
 const a=Math.atan2(g.x-this.pos.x,g.z-this.pos.z)
 this.root.rotation.y=a
 move(this.pos,Math.sin(a)*dt*speed,Math.cos(a)*dt*speed);this.walk+=speed*dt*3.2
 }
 pose(t:number,target:Point,angry=false,dt=.016,scripted=false){
 const staring=this.state==='Suspicious'
 if(staring&&this.frozen)return
 this.frozen=staring
 const blend=1-Math.exp(-dt*11)
 this.stride=scripted?(angry||this.coffee?1:0):T.MathUtils.lerp(this.stride,this.walk!==this.lastWalk?1:0,blend)
 this.lastWalk=this.walk
 this.attack=scripted?+angry:T.MathUtils.lerp(this.attack,+angry,blend)
 const reach=this.attack
 if(!angry&&!this.coffee&&this.state==='Idle'&&t%10>8)t-=t%10-8
 const swing=Math.sin(this.walk)*this.stride,b=this.body
 this.tie.rotation.x=-.1-.06*swing-(angry?.3:0)
 this.tie.rotation.z=.055*swing
 this.digits.forEach((v,i)=>v.rotation.x=-.35+.19*Math.sin(t*3+i*.3))
 this.mouth.scale.y=t<this.speaking?1.5+.9*Math.sin(t*39):.62
 b.position.y=this.seated?-.52:.012*Math.sin(3*t)+.024*Math.abs(swing)
 b.rotation.x=.075*reach+.012*Math.cos(t*2)
 this.head.rotation.z=this.coffee?.034:-.146+.04*Math.sin(t)-.19*Math.pow(Math.max(0,Math.sin(t*.88)),12)
 const a=Math.atan2(target.x-this.pos.x,target.z-this.pos.z)-this.root.rotation.y
 this.head.rotation.y=T.MathUtils.lerp(this.head.rotation.y,T.MathUtils.clamp(Math.atan2(Math.sin(a),Math.cos(a)),-.71,.71),scripted||staring?1:blend)
 this.eyes.forEach((o,i)=>o.position.x=(i?1:-1)*.058+.013*Math.sin(a))
 this.head.rotation.x=this.seated?0:Math.min(.36,.45/dist(this.pos,target))
 this.arms.forEach((v,i)=>{
 const k=i?1:-1
 const talk=this.coffee&&t<this.speaking
 const swingArm=Math.sin(this.walk-.36)*this.stride*k
 v.rotation.x=this.seated?-.82:this.coffee?(i?-.18:(talk?-.69+.36*Math.cos(t*6):-.26+.12*Math.cos(t*6))):swingArm*(.41+.34*reach)-reach*.68
 v.rotation.z=k*(.095+reach*.06+(talk&&!i?.38+.22*Math.sin(t*5):0))
 this.elbows[i].rotation.x=this.coffee?(i?-1.27+.06*Math.sin(t*3):talk?-1.51+.48*Math.sin(t*5):-1.09+.29*Math.sin(t*5)):-.14-reach*.54
 const bend=this.stride*Math.max(0,Math.cos(this.walk)*k)*(.49+.33*reach)
 this.legs[i].rotation.x=this.seated?-1.42:-swing*k*(.39+.12*reach)-bend*.56
 this.knees[i].rotation.x=this.seated?1.43:bend
 })
 }
}
