import {test,expect} from '@playwright/test'
// Steer the camera and send ordinary key events. Never move the avatar directly.
test('walk a shift',async({page:p})=>{
 await p.goto('/?cinematic=1')
 await p.waitForFunction(()=>window.game)
 await p.evaluate(()=>window.game.checkpoint())
 const walk=async(x:number,z:number,run=false)=>{
 const result=await p.evaluate(async([x,z,run])=>{
 const {s,camera}=window.game,P=camera.position
 const press=(code:string,down:boolean)=>window.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code}))
 const start=performance.now()
 if(run)press('ShiftLeft',true)
 press('KeyW',true)
 while(Math.hypot(x-P.x,z-P.z)>(run?.42:.23)&&s.mode==='play'&&performance.now()-start<10000){
 camera.rotation.y=Math.atan2(P.x-x,P.z-z)
 await new Promise(requestAnimationFrame)
 }
 press('KeyW',false);press('ShiftLeft',false)
 await new Promise(r=>setTimeout(r,200))
 return {x:P.x,z:P.z,mode:s.mode,step:s.step,state:window.game.boss.state}
 },[x,z,+run])
 expect(Math.hypot(x-result.x,z-result.z),JSON.stringify(result)).toBeLessThan(.65)
 }
 const use=async(yaw:number,i:number)=>{
 await p.evaluate(a=>window.game.camera.rotation.y=a,yaw)
 expect(await p.evaluate(()=>window.game.focus())).toBe(i)
 await p.keyboard.press('e')
 }
 const pi=Math.PI
 await use(0,0);await p.getByText('Complete',{exact:true}).click()
 await p.getByText(/Requirements have changed/).waitFor()
 await p.getByText(/Leave desk/).click()
 await walk(-12,5.63);await walk(-10,5.63);await walk(-10,0)
 await walk(4,.6,true);await use(pi,11);await walk(4,4.82);await walk(6.7,4.82);await use(0,9)
 await walk(4,4.82);await walk(4,0);await walk(-4,0);await walk(-4,-7.55);await use(0,1)
 await walk(-4,0);await walk(5,0);await walk(5,-3)
 await p.waitForFunction(()=>window.game.s.step===3)
 await walk(5,0,true);await walk(14,0,true);await use(0,10)
 await walk(14,-5,true);await use(0,2)
 await walk(14,0,true);await walk(12,.6);await use(pi,12)
 await walk(12,3.55);await walk(14.55,3.55);await use(0,3)
 await walk(13,6.38);await use(pi,5)
 await walk(12,3.5);await walk(12,0,true)
 await p.keyboard.press('j');await walk(-10,0,true);await walk(-10,5.64,true);await walk(-12,5.64);await use(0,0)
 await p.getByText('Close final ticket').click()
 await walk(16.85,.6,true);await use(-pi/2,7)
 await expect(p.locator('h2')).toHaveText('OUT OF OFFICE')
})
