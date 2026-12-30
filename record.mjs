import {chromium} from 'playwright'
import {preview} from 'vite'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import fs from 'node:fs'
const root='shots-rc'
fs.mkdirSync(root,{recursive:true})
const server=await preview({configFile:false,base:'/just-a-quick-sync/',preview:{host:'127.0.0.1',port:4343}})
const b=await chromium.launch({channel:'msedge'})
try{
 const page=await b.newPage({viewport:{width:1920,height:1080}})
 page.on('pageerror',console.error)
 page.on('console',m=>{if(m.type()==='error')console.error(m.text())})
 await page.goto(server.resolvedUrls.local[0]+'?trailer=1&record=1')
 await page.waitForFunction(()=>window.seek)
 const seek=t=>page.evaluate(t=>window.seek(t),t)
 const cdp=await page.context().newCDPSession(page)
 const grab=async()=>Buffer.from((await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:96})).data,'base64')
 if(!process.argv.includes('--movie')){
 const sheet=await b.newPage({viewport:{width:1200,height:900}})
 let html='<body style="margin:0;font-size:0">'
 for(const t of [1,2.4,5,7,9.3,10,10.6,11.3,11.9,13,15.5,17,18.3,19.8,20.7,24]){
 await seek(t)
 const data=await grab()
 fs.writeFileSync(root+'/frame-'+t+'.jpg',data)
 html+='<img width="400" src="data:image/jpeg;base64,'+data.toString('base64')+'">'
 }
 await sheet.setViewportSize({width:1600,height:900});await sheet.setContent(html)
 await sheet.screenshot({path:root+'/motion.jpg',quality:95})
 }else{
 const pcm=await page.evaluate(async()=>{
 const mix=await window.mix,bytes=new Int16Array(mix.length*2)
 for(let channel=0;channel<2;channel++){
 const samples=mix.getChannelData(channel)
 for(let i=0;i<samples.length;i++)bytes[2*i+channel]=32767*Math.min(1,Math.max(-1,samples[i]))
 }
 let raw='',data=new Uint8Array(bytes.buffer)
 for(let i=0;i<data.length;i+=32768)raw+=String.fromCharCode(...data.subarray(i,i+32768))
 return btoa(raw)
 })
 const sound=root+'/trailer.pcm'
 fs.writeFileSync(sound,Buffer.from(pcm,'base64'))
 const ff=spawn(process.env.FFMPEG||'ffmpeg',['-hide_banner','-loglevel','error','-y','-f','image2pipe','-framerate','30','-vcodec','mjpeg','-i','pipe:0','-f','s16le','-ar','48000','-ac','2','-i',sound,'-c:v','libx264','-preset','fast','-crf','16','-pix_fmt','yuv420p','-af','volume=8dB','-c:a','aac','-b:a','192k','-movflags','+faststart','Just-a-Quick-Sync-Trailer.mp4'],{stdio:['pipe','ignore','inherit'],windowsHide:true})
 const exit=once(ff,'close')
 for(let i=0;i<750;i++){
 await seek(i/30)
 if(!ff.stdin.write(await grab()))await once(ff.stdin,'drain')
 if(i%150===0)console.log(i)
 }
 ff.stdin.end()
 if((await exit)[0])throw Error('FFmpeg failed')
 }
}finally{await b.close();server.httpServer.close()}
