import {grain} from './finish'
import * as T from 'three'
import {surface} from './art'
import {part as p,black,steel,paper,shadow,paint,glow,rnd,label} from './art'
import {scene} from './art'
import {block} from './nav'
const oak=grain('#bd9975',true),metal=grain('#43515b'),fabric=surface('#303846',3,4,false)
const porcelain=new T.MeshPhongMaterial({color:'#dedacd',specular:0x888888,shininess:62})
const stain=new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:paint(c=>{
 c.lineWidth=7;c.strokeStyle='#69381855';c.beginPath();c.arc(64,64,57,.23,5.87);c.stroke()
 for(let i=0;i<24;i++){c.fillStyle='#653e1a40';c.fillRect(rnd()*128,rnd()*128,2,2)}
},128,128)})
export let haunted:T.Mesh
const screens=Array.from({length:4},(_,j)=>glow('#ffffff',paint(c=>{
 c.fillStyle=j===1?'#135461':'#0d1d2b';c.fillRect(0,0,512,300)
 c.fillStyle='#32465b';c.fillRect(0,0,512,25);c.fillRect(0,0,76,290)
 c.fillStyle='#b9ffff';c.font='bold 14px Arial';c.fillText('Taskwell    /    '+['Terminal','Workspace','Analytics','Mail'][j],12,18)
 for(let i=0;i<24;i++){
 c.fillStyle=['#7ddacc','#7094be','#dfa776','#8898af'][i%4];c.fillRect(12,40+i*10,44,2)
 c.fillRect(96+Math.floor(rnd()*4)*16,40+i*10,40+rnd()*280,3)
 }
 if(j===1){c.fillStyle='#edf4f2';c.fillRect(110,70,362,157);c.fillStyle='#112834';c.font='bold 22px Arial';c.fillText('TASK-404',130,115);c.font='17px Arial';c.fillText('Update API requirements document',130,150);c.fillStyle='#168772';c.fillRect(130,178,105,30);c.fillStyle='white';c.fillText('Complete',142,199)}
},512,300)))
export function chair(x:number,z:number){
 shadow(x,z,1.3,1.3)
 p(x,.28,z,.08,.42,.08,steel,undefined,3)
 for(let i=0;i<5;i++){
 const a=i*1.257
 p(x+.16*Math.sin(a),.105,z+.16*Math.cos(a),.045,.04,.32,steel,undefined,0,0,a)
 p(x+.31*Math.sin(a),.055,z+.31*Math.cos(a),.09,.1,.095,black,undefined,2)
 }
 p(x,.48,z,.54,.12,.52,fabric,undefined,1)
 p(x,.83,z+.245,.49,.66,.095,fabric,undefined,1,.13)
 for(const s of [-1,1]){
 p(x+s*.29,.61,z,.034,.24,.055,steel)
 p(x+s*.29,.74,z,.055,.05,.32,black,undefined,1)
 }
 block(x,z,.58,.58,1.15)
}
export function plant(x:number,z:number){
 shadow(x,z,1.5,1.5);block(x,z,.55,.55,.7)
 p(x,.31,z,.55,.62,.55,steel,undefined,3)
 p(x,.62,z,.5,.04,.5,black,undefined,3)
 for(let i=0;i<22;i++){
 const a=rnd()*6.28,r=rnd()*.36
 p(x+r*Math.sin(a),1+rnd()*.24,z+r*Math.cos(a),.135,.66+rnd()*.62,.049,['#426447','#648452','#284b40'][i%3],undefined,2,r*2,a)
 }
}
export let monitor:ReturnType<typeof p>
export function desk(x:number,z:number,home=false){
 block(x,z,2.38,1.04,1.39);shadow(x,z,4.2,2.4)
 p(x,.748,z,2.38,.078,1.04,oak)
 p(x,1,z-.49,2.38,.65,.055,'#506676')
 for(const s of [-1,1]){
 p(x+s*1.09,.36,z,.065,.72,.93,steel)
 p(x+s*.56,1.22,z-.448,.13,.14,.006,s>0?'#ffc069':'#cee468',undefined,0,0,0,s*.14)
 }
 p(x+.78,.34,z-.1,.32,.68,.66,black,undefined,1)
 for(let i=0;i<6;i++)p(x+.78,.3+i*.038,z+.235,.26,.009,.01,steel)
 p(x,.8,z-.18,.35,.024,.22,black);p(x,.99,z-.23,.068,.37,.075,steel)
 p(x,1.18,z-.18,.94,.56,.065,black,undefined,1)
 const display=p(x,1.18,z-.145,.893,.51,.006,screens[home?1:Math.floor(rnd()*4)],home||x===-4&&z===4?scene:undefined)
 if(x===-4&&z===4)haunted=display
 if(home)monitor=display
 p(x+.88,.789,z+.291,.168,.001,.168,stain)
 if(x===14){display.scale.x=1.36;p(x,1.18,z-.19,1.42,.59,.06,black)}
 if(x===-8&&z>0){
 for(const sign of [-1,1]){
 const xx=x+sign*.807
 p(xx,1.27,z-.04,.718,.478,.045,black,undefined,0,0,-sign*.38)
 p(xx-sign*.01,1.27,z-.016,.688,.445,.012,screens[sign+1],undefined,0,0,-sign*.38)
 p(xx,.93,z-.042,.045,.31,.06,steel)
 }
 for(let i=0;i<3;i++){p(x-.925+i*.112,.892,z+.32,.083,.21,.083,'#406253',undefined,3);p(x-.925+i*.112,.98,z+.32,.086,.026,.086,'#cef05d',undefined,3)}
 }else if(z<0&&x<0){
 p(x-.83,.824,z+.08,.45,.024,.32,black)
 for(let i=0;i<5;i++)p(x-.99+i*.079,.841,z+.12,.072,.005,.14,['#f6b140','#dd4463','#59bba3','#449ac5','#704c88'][i])
 }else if(x===-4){
 for(let j=0;j<4;j++)for(let i=j;i<7-j;i++)p(x-.986+i*.056,.85+j*.055,z+.08,.055,.054,.088,['#ac2521','#f5ab36','#307499','#6eb782'][j])
 }else if(home){
 p(x-.385,1.04,z-.133,.196,.146,.009,label('DO NOT|DEPLOY FRI','#ffcc64','#301912',70,300),undefined,0,0,0,.13)
 p(x+.39,1.006,z-.133,.139,.129,.009,label('CALL|MOM','#afdaa0','#173831',100,380),undefined,0,0,0,-.12)
 p(x-.685,.82,z+.24,.24,.005,.16,label('API   →   DB|↓  404  ↓','#f6ebdb','#295677',63,320),undefined,0,-Math.PI/2,.27)
 }else if(x===-12){
 p(x-.8,.822,z+.15,.32,.003,.4,label('DEAR TEAM,|I QUIT.|— ALEX','#e5e0d1','#322f2c',65,560),undefined,0,-Math.PI/2)
 }else{
 p(x-.82,.89,z-.15,.16,.193,.16,'#a35538',undefined,3)
 for(let j=0;j<9;j++)p(x-.82+.06*Math.cos(j),1.054,z-.15+.06*Math.sin(j),.073,.245,.054,'#457747',undefined,2,.56,-j)
 }
 p(x,.805,z+.24,.58,.035,.194,black)
 for(let j=0;j<5;j++)for(let i=0;i<16;i++)p(x-.263+i*.035,.827,z+.17+j*.033,.029,.012,.026,x===-8&&i%5===0?paper:steel)
 p(x+.48,.79,z+.22,.31,.007,.32,steel);p(x+.46,.817,z+.23,.071,.055,.12,black,undefined,2)
 for(let i=0;i<4;i++)p(x-.81,.793+i*.005,z+.14,.3,.004,.38,i===0?'#ba582d':paper,undefined,0,0,rnd()*.4)
 p(x+.78,.862,z+.22,.12,.15,.12,porcelain,undefined,3)
 p(x+.78,.939,z+.22,.106,.005,.106,'#543322',undefined,3)

 p(x+.849,.86,z+.22,.075,.09,.024,paper,undefined,2)
 p(x+.96,.93,z-.23,.083,.29,.083,'#6da4b1',undefined,3)
 p(x+.96,1.09,z-.23,.053,.04,.053,paper,undefined,3)
 p(x-.9,.24,z+.72,.34,.48,.34,steel,undefined,3);p(x-.9,.485,z+.72,.31,.01,.31,black,undefined,3)
 block(x-.9,z+.72,.34,.34,.49)
 if(home){
 p(x,.99,z-.535,1.44,.32,.017,label('◢   ANALYST   /   404','#bf562e','#fff4d9',46))
 p(x+.85,1.21,z-.54,.22,.11,.015,glow('#ffb160'))
 }
 for(let k=0;k<8;k++)p(x-.81,.815,z+.045+k*.027,.21,.001,.004,steel)
 if(!home)chair(x,z+1.02)
 if(home||rnd()>.5){
 p(x-.85,.8,z-.22,.24,.02,.24,steel,undefined,3)
 p(x-.85,1.06,z-.22,.024,.51,.024,steel,undefined,3,0,0,-.2)
 p(x-.75,1.34,z-.18,.22,.17,.22,'#cd632c',undefined,3,0,0,.42)
 p(x-.72,1.26,z-.18,.18,.04,.18,glow('#ffebaf'),undefined,2,0,0,.42)
 }
}
export const led=glow('#50ffb5')
export function rack(x:number,z:number,id:string){
 block(x,z,1.45,1.2);shadow(x,z,3,2)
 p(x,1.37,z,1.45,2.74,1.2,black)
 for(let i=0;i<16;i++){
 p(x,.16+i*.147,z-.61,1.28,.124,.05,metal)
 for(let j=0;j<9;j++)p(x-.48+j*.104,.16+i*.147,z-.64,.077,.082,.015,black)
 p(x+.49,.16+i*.147,z-.64,.043,.028,.021,i%4?led:glow('#ff713e'))
 }
 p(x,2.55,z-.61,1.2,.26,.04,label(id))
}
