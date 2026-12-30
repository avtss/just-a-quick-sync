import {preview} from 'vite'
import {chromium} from 'playwright'
import fs from 'node:fs'
const root='shots-v2/'+process.argv[2]
fs.mkdirSync(root,{recursive:true})
const server=await preview({configFile:false,base:'/just-a-quick-sync/',preview:{host:'127.0.0.1',port:4321}})
const browser=await chromium.launch({channel:'msedge'})
try{
const p=await browser.newPage({viewport:{width:1280,height:720}})
const url=server.resolvedUrls.local[0]
p.on('pageerror',console.error)
const imgs=[],metrics={}
async function snap(name){
 await p.waitForTimeout(320)
 const buf=await p.screenshot({path:root+'/'+name+'.png'})
 imgs.push('<img width="480" src="data:image/png;base64,'+buf.toString('base64')+'">')
}
await p.goto(url);await p.getByText('Settings').click();await p.locator('#reduced').check();await p.getByText('← Back').click()
await snap('menu')
await p.goto(url+'?cinematic=1');await p.waitForFunction(()=>window.game)
for(const [name,v] of Object.entries({desk:[-12,1.26,4.92,0,-.08],office:[-14,1.6,1,-2.33],kitchen:[-4,1.64,-3,0],coffee:[-3,1.64,-4.65,0,-.1],manager:[11.28,1.64,0,Math.PI/2,.22],meeting:[5,1.64,-3.19,0],night:[15,1.6,0,Math.PI/2],servers:[13,1.62,4.18,Math.PI],chase:[13,1.6,0,Math.PI/2],city:[-10,1.62,8,Math.PI]})){
 await p.evaluate(([name,v])=>{
 const g=window.game;g.s.mode='pause';g.s.night=['manager','night','servers','chase','city'].includes(name);g.s.red=name==='chase'
 g.s.time=2;g.boss.seated=name==='meeting';g.boss.place(...(name==='meeting'?[5,-8.57,0]:[10,0,Math.PI/2]))
 g.view(...v);document.getElementById('overlay').style.display='none'
 },[name,v])
 await snap(name)
 if(['office','night','chase'].includes(name))metrics[name]=await p.evaluate(async()=>{
 const g=window.game;g.s.mode='play';let n=0,t=performance.now()
 while(performance.now()-t<2000){await new Promise(requestAnimationFrame);n++}
 return +(1000*n/(performance.now()-t)).toFixed(1)
 })
}
await p.evaluate(()=>{window.game.s.mode='play';window.game.view(-12,1.26,4.92,0,-.08);document.getElementById('overlay').style.display=''})
await p.waitForTimeout(100);await p.keyboard.press('e');await snap('workspace')
console.log(metrics);fs.writeFileSync(root+'/metrics.json',JSON.stringify(metrics))
const sheet=await browser.newPage({viewport:{width:960,height:810}})
for(let i=0;i<2;i++){await sheet.setContent('<body style="margin:0;font-size:0">'+imgs.slice(6*i,6*i+6).join(''));await sheet.screenshot({path:root+'/'+i+'.jpg',quality:94})}
}finally{await browser.close();server.httpServer.close()}
