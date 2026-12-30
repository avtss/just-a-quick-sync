import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
export const scene=new T.Scene(),camera=new T.PerspectiveCamera(70,1,.035,130)
scene.add(camera)
export let seed=414
export function rnd(){return (seed=seed*16807%2147483647)/2147483647}
export function paint(draw:(c:CanvasRenderingContext2D)=>void,w=512,h=512){
 const a=document.createElement('canvas');a.width=w;a.height=h;draw(a.getContext('2d')!)
 const t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}
export const glow=(color:string,map?:T.Texture)=>new T.MeshBasicMaterial({color,map:map||null})
export function label(lines:string,bg='#102530',ink='#e5ffef',size=52,h=128){
 return glow('#ffffff',paint(c=>{
 c.fillStyle=bg;c.fillRect(0,0,512,h);c.fillStyle=ink;c.textAlign='center';c.font='bold '+size+'px Arial'
 const rows=lines.split('|');rows.forEach((s,i)=>c.fillText(s,256,h/2+size*(.35+1.24*(i-(rows.length-1)/2)),475))
 },512,h))
}
const cube=new T.BoxGeometry(),round=new RoundedBoxGeometry(1,1,1,2,.09),ball=new T.SphereGeometry(.5,14,10),tube=new T.CylinderGeometry(.5,.5,1,14)
const colors=new Map<string,T.Material>()
export type Mat=T.Material|string
const batches=new Map<T.BufferGeometry,Map<T.Material,T.Matrix4[]>>()
export function part(x:number,y:number,z:number,w:number,h:number,d:number,m:Mat,parent?:T.Object3D,kind=0,rx=0,ry=0,rz=0){
 if(typeof m==='string'){if(!colors.has(m))colors.set(m,m===black||m===steel?new T.MeshPhongMaterial({color:m,shininess:38,specular:m===steel?0x49545a:0x171924}):new T.MeshLambertMaterial({color:m}));m=colors.get(m)!}
 const geo=[cube,round,ball,tube][kind]
 const o=new T.Mesh(geo,m);o.scale.set(w,h,d);o.position.set(x,y,z);o.rotation.set(rx,ry,rz)
 if(parent)parent.add(o)
 else{
 o.updateMatrix()
 if(!batches.has(geo))batches.set(geo,new Map())
 const group=batches.get(geo)!
 if(!group.has(m))group.set(m,[])
 group.get(m)!.push(o.matrix)
 }
 return o
}
export function flush(){
 for(const [geo,group] of batches)for(const [m,list] of group){
 const mesh=new T.InstancedMesh(geo,m,list.length)
 list.forEach((v,i)=>mesh.setMatrixAt(i,v));scene.add(mesh)
 }
 batches.clear()
}
export const steel='#333d46',black='#141d27',paper='#e0dbca'
const ao=new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:paint(c=>{
 const g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#000b');g.addColorStop(1,'#0000');c.fillStyle=g;c.fillRect(0,0,128,128)
},128,128)})
export function shadow(x:number,z:number,w:number,d:number,parent?:T.Object3D){part(x,.009,z,w,.002,d,ao,parent)}
export function surface(color:string,a:number,b:number,grid=true){
 const map=paint(c=>{
 c.fillStyle=color;c.fillRect(0,0,256,256)
 for(let i=0;i<18000;i++){c.fillStyle=rnd()<.5?'#ffffff16':'#0002';c.fillRect(rnd()*256,rnd()*256,1,3)}
 if(a===36){
 for(let j=0;j<90;j++){c.fillStyle=j%2?'#ffffff0c':'#0001';c.fillRect(0,rnd()*256,256,1+rnd()*3)}
 }
 if(a===30)for(let j=0;j<980;j++){c.fillStyle='#24282b52';c.fillRect(rnd()*256,rnd()*256,1.4,1.6)}
 if(grid){c.strokeStyle='#10182266';c.lineWidth=4;c.strokeRect(0,0,256,256)}
 },256,256)
 map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(a,b)
 return new T.MeshLambertMaterial({map})
}
