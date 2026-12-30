import {camera} from './art'
import {Point,dist} from './nav'
let ctx:AudioContext,master:GainNode,noise:AudioBuffer,fan:GainNode
const directional:{pan:StereoPannerNode,amp:GainNode,point:Point}[]=[]
let volume=.42
export function level(v:number){volume=v;if(master)master.gain.value=v}
export function audio(){
 if(ctx){void ctx.resume();return}
 ctx=new AudioContext();master=ctx.createGain();master.connect(ctx.destination);level(volume)
 noise=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate)
 const data=noise.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
 for(const [hz,g] of [[250,.12],[5500,.012],[1600,.05],[90,.17]]){
 const n=ctx.createBufferSource(),f=ctx.createBiquadFilter(),amp=ctx.createGain()
 n.buffer=noise;n.loop=true;f.frequency.value=hz;amp.gain.value=g
 n.connect(f).connect(amp)
 if(hz===5500||hz===1600){
 const pan=ctx.createStereoPanner();amp.connect(pan).connect(master)
 directional.push({pan,amp,point:hz===5500?{x:0,z:-10}:{x:13,z:7}})
 }else amp.connect(master)
 n.start()
 if(hz===1600)fan=amp
 }
 for(const hz of [60,120,121.5]){
 const o=ctx.createOscillator(),a=ctx.createGain();o.frequency.value=hz;a.gain.value=.015;o.connect(a).connect(master);o.start()
 }
}
export function fx(hz:number,d=.2,v=.1,at?:Point,delay=0,rough=false){
 if(!ctx)return
 synth(ctx,master,noise,hz,d,v,at,delay,rough,Math.random())
}
function synth(ctx:BaseAudioContext,master:GainNode,noise:AudioBuffer,hz:number,d:number,v:number,at:Point|undefined,delay:number,rough:boolean,offset:number){
 const g=ctx.createGain(),pan=ctx.createStereoPanner(),t=ctx.currentTime+delay
 if(at){
 const dx=at.x-camera.position.x,dz=at.z-camera.position.z,a=camera.rotation.y
 pan.pan.value=(dx*Math.cos(a)-dz*Math.sin(a))/(dist(camera.position,at)+.01)
 v/=1+dist(camera.position,at)*.24
 }
 if(hz<0){
 const n=ctx.createBufferSource(),f=ctx.createBiquadFilter();n.buffer=noise;n.loop=true
 f.frequency.value=-hz;n.connect(f).connect(g);n.start(t,offset);n.stop(t+d)
 }else{
 const o=ctx.createOscillator();o.type=rough?'triangle':'sine';o.frequency.value=hz
 if(rough)o.frequency.exponentialRampToValueAtTime(hz*.63,t+d)
 o.connect(g);o.start(t);o.stop(t+d)
 }
 g.connect(pan).connect(master)
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.04,d*.3));g.gain.exponentialRampToValueAtTime(.0001,t+d)
}
export function voice(p:Point,hz:number){
 for(let i=0;i<10;i++){fx(hz*(1+Math.random()*.55),.19,.17,p,i*.128,true);fx(-1800,.13,.06,p,i*.128)}
}
export function ambience(t:number,dt:number,night:boolean,chase:boolean,low:boolean,quiet:boolean){
 if(!master)return
 master.gain.setTargetAtTime(quiet?0:volume,ctx.currentTime,.04)
 const a=camera.rotation.y,pos=camera.position
 for(const {pan,amp,point} of directional){
 if(amp!==fan){point.x=pos.x;point.z=pos.z<0?-10:10}
 const d=dist(pos,point)
 amp.gain.setTargetAtTime((amp===fan?.41:.096)/(1+d),ctx.currentTime,.15)
 pan.pan.value=((point.x-pos.x)*Math.cos(a)-(point.z-pos.z)*Math.sin(a))/(d+.1)
 }
 if(quiet)return
 const tick=(n:number)=>t%n<dt
 if(tick(.24)&&Math.random()>.35&&(!night||t%19<2))fx(-2200-Math.random()*800,.061,.17,{x:night?-4:-8,z:5})
 if(!night&&tick(8))voice({x:-12,z:-7},101)
 if(!night&&tick(19))for(let i=0;i<4;i++)fx(289-i*17,.19,.053,{x:-4,z:-7},i*.19,true)
 if(tick(4.5))fx(118,.67,.023,{x:Math.round(pos.x/4)*4,z:0},0,true)
 if(night&&tick(12))fx(-115,2.7,.93)
 if(night&&tick(3.2))fx(-330,.34,.36,{x:camera.position.x-3,z:2})
 if(chase&&tick(.73)){fx(63,.24,.43);fx(48,.17,.3,undefined,.17)}
 if((chase||low)&&tick(1.6))fx(-1250,1.3,.14)
 if(low&&tick(6)){fx(855,.38,.07);voice({x:camera.position.x+1,z:camera.position.z},67)}
}
// Render the same effect generator once, independent of display refresh rate.
export function trailerSound(){
 const c=new OfflineAudioContext(2,25*48000,48000),out=c.createGain()
 out.gain.value=.78;out.connect(c.destination)
 let seed=404
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 const buffer=c.createBuffer(1,144000,48000),data=buffer.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=rand()*2-1
 const cue=(t:number,hz:number,d:number,v:number,rough=false)=>synth(c,out,buffer,hz,d,v,undefined,t,rough,rand())
 for(let i=0;i<12;i++){cue(i,-315,2,.19);cue(i,-3800,2,.024)}
 for(let i=0;i<14;i++)cue(.1+i*.141,-1800-rand()*1300,.09,.19)
 cue(2.16,-3500,.13,.36)
 for(const t of [3,3.54,4.08,6.12]){cue(t,700,.26,.115);cue(t+.12,990,.38,.09)}
 for(const t of [6.8,7.86]){cue(t,610,.25,.1);cue(t+.16,610,.25,.09)}
 for(const [t,hz,n] of [[9.32,157,17],[20.33,91,9]]){
 for(let i=0;i<n;i++){cue(t+i*.128,hz*(1+rand()*.55),.19,.22,true);cue(t+i*.128,-1800,.13,.085)}
 }
 for(let i=0;i<5;i++)cue(9+i*.48,-420,.25,.31)
 cue(11.98,-690,.38,.77);cue(12.02,82,.61,.41,true)
 cue(12.85,-130,2.1,.62)
 for(let i=0;i<8;i++){const t=14.75+i*.65;cue(t,63,.24,.35);cue(t+.17,48,.17,.27)}
 for(let i=0;i<19;i++){cue(15+i*.255,-270,.24,.37+i*.023);cue(15.12+i*.255,-580,.15,.3)}
 for(const t of [15,16.3,17.6,18.9])cue(t,-1390,1.3,.16)
 cue(20,99,1.8,.47,true);cue(20,-220,1,.75);cue(23.18,700,.34,.1);cue(23.3,990,.53,.08)
 return c.startRendering()
}
