import {chromium} from 'playwright'
import {preview} from 'vite'
import assert from 'node:assert/strict'
const server=process.argv[2]?null:await preview({configFile:false,base:'/just-a-quick-sync/',preview:{host:'127.0.0.1',port:4421}})
const url=process.argv[2]||server.resolvedUrls.local[0]
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge'})
try{
 const page=await browser.newPage({viewport:{width:1280,height:720}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
 await page.addInitScript(()=>{window.AudioContext=class extends AudioContext{constructor(){super();window.audioCheck=this}}})
 console.log(url)
 async function openGame(target){
   assert.equal((await page.goto(target,{timeout:60000})).status(),200)
   if(new URL(target).hostname==='rawcdn.githack.com'){
     const confirm=page.getByRole('button',{name:'Open the page'})
     if(await confirm.isVisible())await confirm.click()
   }
 }
 await openGame(url)
 await page.getByText(/Start Shift/).waitFor()
 for(const path of ['preview.jpg','favicon.svg','THREE-LICENSE.txt']){
 const response=await page.request.get(new URL(path,url).href)
 assert.equal(response.status(),200)
 console.log(path,response.headers()['content-type'])
 }
 await page.getByText(/Start Shift/).click()
 await page.waitForFunction(()=>document.pointerLockElement===document.querySelector('canvas')&&window.audioCheck?.state==='running',null,{timeout:5000})
 assert(await page.evaluate(()=>!document.querySelector('canvas').getContext('webgl2').isContextLost()))
 console.log('WebGL 2, audio and pointer lock OK')
 await page.keyboard.press('e')
 await page.getByText('Complete',{exact:true}).waitFor()
 await openGame(url+'?cinematic=1')
 await page.waitForFunction(()=>window.game?.camera)
 await page.keyboard.press('7')
 await page.waitForFunction(()=>window.game.s.night)
 await openGame(url+'?trailer=1')
 await page.getByText(/One last ticket/).waitFor()
 await page.mouse.click(100,100)
 await page.waitForFunction(()=>window.audioCheck?.state==='running')
 await page.getByText(/Got a minute/).waitFor()
 assert.deepEqual(errors,[])
 console.log('Workstation, cinematic and trailer OK')
}finally{await browser.close();server?.httpServer.close()}
