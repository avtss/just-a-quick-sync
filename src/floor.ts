import {bakeAO,glazing,skyline,weather,grain} from './finish'
import * as T from 'three'
import {part as p,black,steel,paper,shadow,paint,glow,rnd,label,surface,scene,flush,camera} from './art'
import {desk,plant,rack,chair,led} from './props'
import {block} from './nav'
export const doors:{x:number,z:number,b:ReturnType<typeof block>,mesh:T.Mesh}[]=[]
const wall=surface('#aab0aa',4,2,false),glass=glazing()
const light=glow('#efffff'),exit=label('EXIT   ›','#007557'),red=glow('#fc472e')
const sky=glow('#fff',paint(c=>{
 const g=c.createLinearGradient(0,0,0,512);g.addColorStop(0,'#386589');g.addColorStop(.52,'#ffa264');g.addColorStop(1,'#b34129');c.fillStyle=g;c.fillRect(0,0,512,512)
}))
const city=glow('#fff',paint(c=>{
 c.fillStyle='#192837';c.fillRect(0,0,512,512)
 for(let i=0;i<16;i++)for(let j=0;j<20;j++){c.fillStyle=rnd()>.72?(rnd()>.4?'#efba77':'#81b5be'):'#243950';c.fillRect(i*32+4,j*26,20,14)}
}))
city.fog=false;city.color.set('#aaccee')
const rain=paint(c=>{for(let i=0;i<1500;i++){c.fillStyle='#acf4ff50';c.fillRect(rnd()*512,rnd()*512,1,rnd()**6*60+2)}})
rain.wrapT=rain.wrapS=T.RepeatWrapping;rain.repeat.set(10,1)
const wet=new T.MeshBasicMaterial({map:rain,transparent:true,depthWrite:false})
function segment(a:number,b:number,z:number,window=false){
 const x=(a+b)/2,w=b-a
 block(x,z,w,.16)
 p(x,1.7,z,w,3.4,.15,window?glass:wall)
 p(x,.085,z,w,.17,.19,steel)
 p(x,3.23,z,w,.34,.2,steel)
 if(window){
 for(let k=a;k<b;k+=1.55)p(k,1.65,z,.046,3.3,.19,steel)
 for(const y of [1.15,1.28])p(x,y,z,w,.065,.17,'#92acae')
 }else p(x,1.04,z,w,.065,.17,'#2d6669')
}
function divide(x:number,s:number,gap=false){
 for(const [a,b] of gap?[[2,6],[8,10]]:[[2,10]]){
 block(x,s*(a+b)/2,.18,b-a)
 p(x,1.7,s*(a+b)/2,.18,3.4,b-a,wall)
 p(x,.09,s*(a+b)/2,.21,.18,b-a,steel)
 }
}
function room(a:number,b:number,s:number,x:number,name:string,window=false,door=false){
 const z=s*2
 segment(a,x-1,z,window);segment(x+1,b,z,window)
 p(x,3,z,2,.8,.2,steel)
 const sign=label(name,'#12343b','#f2fff8',48)
 p(x,2.88,z-s*.11,1.92,.43,.025,sign)
 for(const k of [-1,1])p(x+k,1.32,z,.1,2.64,.26,steel)
 if(door){
 const mesh=p(x,1.3,z,1.97,2.6,.12,'#405663',scene)
 p(.38,0,0,.06,.025,1.35,paper,mesh)
 p(0,.17,0,.58,.13,1.08,sign,mesh)
 doors.push({x,z,b:block(x,z,2,.13),mesh})
 }
}
export const lifts=[-1,1].map(s=>p(17.79,1.35,s*.65,.12,2.7,1.3,'#77838c',scene))
export const posters=['WE ARE|A FAMILY','YOUR MENTAL|HEALTH MATTERS.|PLEASE SUBMIT|A TICKET.','THERE IS NO I|IN TEAM.|THERE ARE THREE|IN RESPONSIBILITY.','WORK HARD.|STAY LATE.','THIS MEETING|COULD HAVE|BEEN AN EMAIL.','EMPLOYEE OF|THE MONTH:|POSITION VACANT','AI WILL NOT|REPLACE YOU.|PLEASE TRAIN|YOUR REPLACEMENT.']
function poster(x:number,z:number,i:number){
 const m=glow('#fff',paint(c=>{
 c.fillStyle=i%2?'#b7482b':'#1c6067';c.fillRect(0,0,512,720)
 c.fillStyle='#ffd598';c.beginPath();c.arc(256,185,121,0,7);c.fill()
 for(let j=0;j<6;j++){c.fillStyle='#142d39';c.fillRect(0,180+j*24,512,4+j*2)}
 c.fillStyle='#fff4d8';c.font='900 57px Arial';c.textAlign='center';posters[i].split('|').forEach((t,j)=>c.fillText(t,256,384+j*66,462))
 c.font='bold 22px Arial';c.fillText('T A S K W E L L     /     PEOPLE',256,676)
 },512,720))
 p(x,1.67,z,.94,1.32,.035,m)
}
export const pickups=[p(14,.809,-6.62,.26,.02,.16,glow('#ffc453'),scene),p(6.7,1.16,3.5,.28,.09,.16,glow('#51e7dc'),scene)]
const printed=p(6.7,.927,4,.31,.005,.42,paper,scene)
const nightmare=label('YOU ARE|STILL HERE.','#711e23','#ffe6ce',64,512)
const posterFace=p(1.45,1.67,1.865,.94,1.32,.006,nightmare,scene)
export const clock=p(-8.63,2.38,-1.89,1.13,.37,.025,label('17:55'),scene)
export function floor(){
 p(0,-.061,0,36,.12,20,surface('#46566a',36,20))
 p(0,3.46,0,36,.12,20,surface('#d1d1c7',30,20))
 for(const s of [-1,1]){
 block(18*s,0,.2,20);p(s*18,1.7,0,.2,3.4,20,wall)
 block(0,10*s,36,.2)
 p(0,1.7,s*10,36,3.4,.04,wet);p(0,1.7,s*9.97,36,3.4,.01,glass)
 p(0,.36,s*10,36,.72,.19,steel)
 for(let x=-18;x<=18;x+=1.8)p(x,1.7,s*10,.085,3.4,.18,black)
 for(let i=0;i<15;i++)p(0,3.26-i*.045,s*9.92,36,.022,.1,steel,undefined,0,.42)
 p(0,0,s*51,150,60,.2,sky)
 skyline(s,city)
 for(let x=-16;x<17;x+=4)for(const z of [0,4*s,8*s]){
 if(!z&&s<0)continue
 p(x,3.37,z,1.95,.07,.69,steel)
 for(const k of [-1,1])p(x,3.32,z+k*.138,1.81,.035,.205,light)
 if(x%8===0)for(let k=0;k<11;k++)p(x+1.47,3.385,z+k*.043,.48,.026,.027,steel)
 }
 }
 room(-18,-8,-1,-13,'01   /   DESIGN',true)
 room(-8,0,-1,-4,'02   /   COFFEE')
 room(0,10,-1,5,'03   /   SYNC',true)
 room(10,18,-1,14,'04   /   DIRECTOR',true,true)
 for(const x of [-8,0,10])divide(x,-1,x!==10)
 room(0,8,1,4,'05   /   STORAGE',false,true);room(8,18,1,12,'06   /   SERVERS',false,true)
 divide(0,1,true);divide(8,1)
 for(const x of [-16,-12,-8,-4])for(const z of [4,7.7,-8,-4.8])if(z>0||x<-9)desk(x,z,x===-12&&z===4)
 desk(14,-7)
 for(const [x,z] of [[-17,2],[-9,-3],[-1,3],[9,-9],[11,-9],[16,3],[-7,-9],[-17,9]])plant(x,z)
 for(const [i,x] of [-7,-1.7,1.45,6.6,9.7,15,17].entries())poster(x,i<2?-1.89:1.89,i)
 for(const x of [-9,1,10]){
 p(x,2.99,0,.12,.43,1.31,exit)
 for(const s of [-1,1])p(x,3.28,s*.47,.035,.3,.035,steel)
 }
 for(const x of [2.62,8.52]){
 p(x,.76,1.877,.33,.72,.098,steel)
 p(x,.4,1.75,.31,.06,.33,black)
 p(x,.72,1.72,.24,.68,.24,'#c42214',undefined,3);p(x,1.1,1.72,.16,.12,.2,black)
 p(x,.72,1.59,.12,.24,.01,paper);p(x+.14,.9,1.7,.04,.45,.04,black)
 }
 p(17.68,2.94,0,.09,.38,2.56,label('LIFTS    /    18   ↓'))
 for(const s of [-1,1])p(17.72,1.37,s*1.35,.24,2.74,.11,black)
 p(17.6,1.3,1.59,.12,.36,.15,red)
 // break room
 p(-4,.46,-9.22,5,.92,1.1,steel);block(-4,-9.22,5,1.1,.94)
 p(-4,.95,-9.22,5,.07,1.2,paper)
 for(let i=0;i<6;i++)p(-6+i*.8,.5,-8.65,.78,.78,.03,'#998777')
 p(-4,1.49,-9,.92,1,.66,black,undefined,1)
 p(-4,1.35,-8.66,.68,.45,.06,steel)
 p(-4,1.8,-8.64,.71,.22,.025,label('BREW  /  E'))
 const chrome=grain('#aab3b6')
 p(-4,1.013,-8.536,.62,.06,.33,chrome)
 for(let i=0;i<8;i++)p(-4.24+i*.068,1.045,-8.539,.021,.005,.256,black)
 p(-4,1.51,-8.562,.137,.11,.155,chrome,undefined,3)
 p(-4,1.433,-8.551,.048,.077,.055,black,undefined,3)
 for(const x of [-4.33,-3.67])p(x,1.713,-8.648,.031,.034,.021,led)
 p(-4,1.151,-8.57,.18,.23,.18,paper,undefined,3)
 p(-5.68,1.24,-9,1,.5,.68,paper,undefined,1);p(-5.75,1.26,-8.65,.69,.32,.03,black)
 p(-5.325,1.374,-8.648,.215,.079,.023,label('17 : 55','#141e20','#a6f886',112,190))
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)p(-5.411+i*.077,1.177+j*.053,-8.649,.062,.032,.03,steel)
 p(-5.456,1.26,-8.599,.032,.305,.04,chrome)
 p(-1,1.12,-9,1.05,2.24,1.16,paper,undefined,1);p(-1,1.47,-8.41,1.05,.04,.03,steel)
 block(-1,-9,1.05,1.2)
 p(-6.98,1.12,-5,1.42,2.24,1,black);block(-6.98,-5,1.42,1)
 p(-6.98,2,-4.48,1.3,.35,.04,label('THIRST™','#ae3526'))
 for(let i=0;i<5;i++)for(let j=0;j<5;j++)p(-7.45+i*.23,.47+j*.28,-4.48,.13,.22,.14,[paper,'#ba4033','#eca24a'][i%3],undefined,3)
 // boardroom
 for(let j=0;j<4;j++){
 const z=-4.75-j*.98
 p(5,.844,z,.155,.026,.484,steel)
 p(5,.86,z,.098,.014,.427,black)
 for(const sign of [-1,1]){
 p(5+sign*.525,.934,z,.081,.198,.081,'#548591',undefined,3)
 p(5+sign*.525,1.048,z,.052,.034,.052,paper,undefined,3)
 }
 }
 p(5,.78,-6.25,2.35,.11,4.35,grain('#925d43',true),undefined,1);block(5,-6.25,2.35,4.35,.84)
 shadow(5,-6,5,7)
 for(const z of [-5,-6.3,-7.6]){
 p(5,.39,z,.55,.72,.55,steel,undefined,3)
 for(const s of [-1,1]){chair(5+s*1.57,z);p(5+s*.85,.85,z,.32,.01,.42,paper)}
 }
 chair(5,-8.98)
 p(5,2.26,-9.7,4.52,1.34,.1,label('●   This meeting is being recorded.','#110f15','#ff6655',34))
 p(1.7,1.76,-9.7,1.9,1.22,.06,label('Q4 ROADMAP|   →   Q5   →   Q6','#d7dcd5','#25546a',49,300))
 for(let i=0;i<3;i++)rack(10+3*i,8,'PROD  /  0'+(i+1))
 for(const x of [9,16.9])rack(x,4.5,'BACKUP')
 p(14.55,1.45,2.16,1.22,1.85,.22,steel);p(14.55,1.87,2.29,1,.29,.05,label('POWER   ⚡'))
 p(14.55,1.32,2.35,.22,.44,.17,red)
 p(11.9,1.86,2.12,1.75,.65,.04,label('LIVE NODE = 02|NEVER REBOOT 01','#ffce71','#221a13',46,190))
 for(let i=0;i<15;i++){
 const x=1.1+i%5*1.25,z=8.99-Math.floor(i/5)*1.24,h=.55+Math.floor(rnd()*3)*.51
 block(x,z,1.12,1.08,h)
 p(x,h/2,z,1.12,h,1.08,'#b58a54')
 p(x,h/2,z,.17,h+.01,1.095,'#d7bb8d')
 p(x+.24,.32,z-.55,.33,.2,.01,paper)
 }
 p(6.7,.52,3.48,1.18,1.04,.84,paper,undefined,1);block(6.7,3.48,1.18,.84,1.04)
 p(6.7,1.06,3.5,.9,.09,.53,black)
 p(14,1.06,-6.53,1.44,.32,.012,label('DIRECTOR  /  ACCESS','#b15a12','#fff6bd',43))
 p(6.7,1.51,2.15,1.42,.4,.06,label('IT  /  SPARES'))
 for(const x of [10,13,16]){
 for(let i=0;i<4;i++){
 const path=new T.CatmullRomCurve3([new T.Vector3(x+i*.07,2.71,8),new T.Vector3(x+.32,3.13,8-i*.11),new T.Vector3(x+1.12,3.21,7),new T.Vector3(x+1.15,3.26,3)])
 scene.add(new T.Mesh(new T.TubeGeometry(path,15,.024,6,false),new T.MeshLambertMaterial({color:i%2?'#bd611d':'#356497'})))
 }
 }
 for(const x of [-16,-12,-8,-4]){
 const cable=new T.CatmullRomCurve3([new T.Vector3(x,1.12,3.78),new T.Vector3(x+.18,.79,3.69),new T.Vector3(x+.5,.77,3.44),new T.Vector3(x+.68,.36,3.45),new T.Vector3(x+.74,.27,3.65)])
 scene.add(new T.Mesh(new T.TubeGeometry(cable,16,.014,5,false),new T.MeshLambertMaterial({color:black})))
 }
 p(-15.27,1.06,3.55,.47,.16,.01,label('ANC   /   E','#176250'))
 for(const s of [-1,1])p(-15.27+s*.117,.89,4.26,.08,.19,.12,black,undefined,2)
 p(-15.27,.99,4.26,.27,.045,.055,black)
 for(let i=0;i<9;i++){
 const x=-3.27+i*.139
 p(x,1.08,-8.86,.105,.2,.1,i%2?paper:'#b24432',undefined,3)
 p(x,1.18,-8.86,.108,.019,.106,steel,undefined,3)
 }
 for(let i=0;i<6;i++)p(-6+i*.8,.79,-8.626,.31,.033,.026,black)
 p(-1.39,1.1,-8.37,.04,.57,.047,chrome)
 p(-1.39,1.737,-8.37,.04,.32,.047,chrome)
 p(-.94,1.956,-8.342,.073,.073,.025,'#ac3124',undefined,2)
 for(let j=0;j<3;j++)p(-1.1+j*.162,.17,-8.413,.119,.022,.03,steel)
 p(-.94,1.81,-8.37,.49,.35,.01,label('STOP STEALING|MY LUNCH.','#f59659','#25181e',55,320),undefined,0,0,0,.1)
 for(let i=0;i<22;i++)p(-16+rnd()*32,.012,rnd()*2-1,.21,.002,.29,paper,undefined,0,0,rnd()*3)
 p(-17.88,1.76,0,.03,.87,3.55,label('◢   taskwell','#164147','#e1efdc',84))
 for(const x of [10,13,16]){
 p(x+1.12,3.21,5.25,.39,.064,5,steel)
 for(let i=0;i<9;i++)p(x+1.12,3.25,3+i*.55,.44,.11,.036,black)
 }
 for(let i=0;i<5;i++)p(6.7,.45+i*.105,3.91,.99,.08,.063,steel)
 p(6.7,.88,4,.79,.05,.33,black)
 p(6.7,.914,4,.57,.014,.29,paper)
 flush()
 const ao={value:bakeAO()}
 scene.traverse(o=>{
 if(!(o instanceof T.Mesh)||!(o.material.isMeshLambertMaterial||o.material.isMeshPhongMaterial))return
 o.material.onBeforeCompile=(shader:any)=>{
 shader.uniforms.footprint=ao;shader.uniforms.late=late;shader.uniforms.danger=danger
 shader.vertexShader='varying vec3 worldP;\n'+shader.vertexShader.replace('#include <project_vertex>',`
 vec4 wp=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 wp=instanceMatrix*wp;
 #endif
 worldP=(modelMatrix*wp).xyz;
 #include <project_vertex>`)
 shader.fragmentShader='varying vec3 worldP; uniform float late,danger;uniform sampler2D footprint;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
 vec2 tile=mod(worldP.xz+2.,4.)-2.;
 float pool=exp(-dot(tile*vec2(.72,.93),tile*vec2(.72,.93)));
 // Project the window frame onto each receiving surface along the evening sun.
 float depth=10.-abs(worldP.z);
 float windowY=worldP.y+depth*.315;
 float windowX=worldP.x-depth*.39;
 float mullion=abs(mod(windowX+.9,1.8)-.9);
 float aperture=smoothstep(.72,.86,windowY)*(1.-smoothstep(2.57,2.77,windowY));
 float beam=aperture*smoothstep(.048,.115+depth*.009,mullion);
 float warm=(1.-late)*(.48*smoothstep(.8,9.,abs(worldP.z))+beam*(1.-smoothstep(5.,9.,depth)));
 float occ=texture2D(footprint,worldP.xz/vec2(36.,20.)+.5).r;
 float bounce=mix(.43+.57*occ,1.,smoothstep(.0,.54,worldP.y));
 float edge=smoothstep(.0,.42,min(18.-abs(worldP.x),10.-abs(worldP.z)));
 float emergency=danger*(.6+.4*cos(worldP.x*.7854));
 outgoingLight *= .74 + .33*pool;
 outgoingLight += diffuseColor.rgb*(warm*vec3(1.74,.56,.115)+pool*mix(vec3(.24,.58,.54),vec3(2.7,.03,.008),emergency)*(.28+late*.63));
 outgoingLight *= bounce*(.62+.38*edge);
 #include <opaque_fragment>`)
 }
 })
}
const late={value:0},danger={value:0}
const ambient=new T.HemisphereLight(0xffebce,0x92768a,1.25),sun=new T.DirectionalLight(0xffb378,1.7)
sun.position.set(-5,3,-8)
const pools=[0,1,2,3].map(()=>new T.PointLight(0xffddaa,12,8))
scene.add(ambient,sun,...pools)
scene.fog=new T.FogExp2('#485361',.032)
export const torch=new T.SpotLight(0xfff0cc,38,18,.59,.9,1.45)
camera.add(torch,torch.target);torch.target.position.set(.03,-.05,-1)
export function lighting(t:number,night:boolean,alarm:boolean,flash:boolean,steady=false){
 weather(t,night)
 printed.position.z=night?4+.28*Math.min(1,t%18/4):3.94
 posterFace.visible=night&&camera.position.x<1
 late.value=+night;danger.value=+alarm
 rain.offset.y=t*.23
 led.color.set(Math.sin(t*5)>-.6?'#58ffaf':'#148979')
 ambient.intensity=night?.77:1.22
 ambient.color.set(night?'#7698bc':'#fff1d7')
 sun.intensity=night?.19:1.26
 if(night&&!steady)sun.intensity+=Math.max(0,1-Math.abs(t%38-21)*2)*.75
 ;(scene.fog as T.FogExp2).density=night?.041:.029
 sky.color.set(night?'#123257':'#ffb479')
 light.color.set(alarm?'#ff4430':night?'#85dbc7':'#ffefd2')
 city.color.set(night?'#839cb5':'#e6bca6')
 scene.fog!.color.set(night?'#0c1a28':'#887372')
 torch.visible=flash
 pools.forEach((l,i)=>{
 const [x,y,z]=[[-12.7,1.7,4],[-4,2.65,-7],[5,2.92,-4],[12,2.7,6]][i]
 l.position.set(x,y,z);l.color.set(i===0?'#ff9142':i===3?'#479dff':'#83ffdd');l.intensity=i===0?4:i===1?6:14
 if(i===2){l.position.set(12,2.62,0);l.intensity=alarm?29:6;l.color.set(alarm?'#ff2812':'#93ffe1')}
 })
}
