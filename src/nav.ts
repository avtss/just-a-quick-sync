export type Point={x:number,z:number}
export const obstacles:{x:number,z:number,w:number,d:number,h:number,open?:boolean}[]=[]
export function block(x:number,z:number,w:number,d:number,h=3.5){
 const b={x,z,w,d,h,open:false}
 obstacles.push(b)
 return b
}
export const dist=(a:Point,b:Point)=>Math.hypot(a.x-b.x,a.z-b.z)
export function free(x:number,z:number,r=.28,height=0){
 return !obstacles.some(b=>!b.open&&b.h>height&&Math.abs(x-b.x)<b.w/2+r&&Math.abs(z-b.z)<b.d/2+r)
}
export function line(a:Point,b:Point,h=1.5,r=0){
 const n=Math.ceil(dist(a,b)*12)
 for(let i=1;i<n;i++)if(!free(a.x+(b.x-a.x)*i/n,a.z+(b.z-a.z)*i/n,r,h))return false
 return true
}
export function move(p:Point,x:number,z:number){
 if(free(p.x+x,p.z))p.x+=x
 if(free(p.x,p.z+z))p.z+=z
}
export function route(a:Point,b:Point){
 const key=(p:Point)=>Math.round(p.x*2)+40+81*(Math.round(p.z*2)+24)
 const pos=(k:number)=>({x:(k%81-40)/2,z:(Math.floor(k/81)-24)/2})
 const start=key(a),queue=[start],prev=new Map([[start,-1]])
 let end=start
 for(let i=0;i<queue.length;i++){
  const k=queue[i],p=pos(k)
  if(dist(p,b)<dist(pos(end),b))end=k
  if(dist(p,b)<.45)break
  for(const j of [k+1,k-1,k+81,k-81]){
   if(prev.has(j))continue
   const q=pos(j)
   if(Math.abs(q.x)>18||Math.abs(q.z)>10||!free(q.x,q.z,.31)||!free((p.x+q.x)/2,(p.z+q.z)/2,.29))continue
   prev.set(j,k);queue.push(j)
  }
 }
 const path:Point[]=[]
 while(end!==start){path.unshift(pos(end));end=prev.get(end)!}
 return path
}
