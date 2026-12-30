import {test,expect,Page} from '@playwright/test'
const shot=(p:Page,n:string)=>p.screenshot({path:'shots-rc/game/'+n+'.jpg',quality:90})
test.beforeEach(async({page})=>{
 page.on('pageerror',err=>{throw err})
 page.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,200))})
})
test('menu, desk, tickets, settings and movement',async({page:p})=>{
 await p.addInitScript(()=>{window.AudioContext=class extends AudioContext {constructor(){super();window.sound=this}}})
 await p.goto('/')
 await p.getByText('Start Shift',{exact:false}).waitFor()
 await shot(p,'menu')
 await p.getByText('Settings').click()
 for(const k of ['mute','steady','reduced'])await p.locator('#'+k).check()
 await p.getByText('← Back').click()
 await p.getByText('Start Shift',{exact:false}).click()
 await p.waitForTimeout(300)
 expect(await p.evaluate(()=>window.sound?.state)).toBe('running')
 await shot(p,'desk')
 await p.keyboard.press('e')
 await p.getByText('Complete',{exact:true}).waitFor({timeout:3000})
 await shot(p,'pc')
 await p.getByText('Complete',{exact:true}).click()
 await p.getByText(/Requirements have changed/).waitFor()
 await p.getByText(/Leave desk/).click()
 await expect(p.locator('#task')).toContainText('Get coffee')
 await p.keyboard.press('Escape')
 await p.getByText('Restart from checkpoint').click()
 await expect(p.locator('#task')).toContainText('Get coffee')
})
test('multiple cameras and collisions',async({page:p})=>{
 await p.goto('/?cinematic=1');await p.waitForFunction(()=>window.game)
 for(const [k,n] of [['2','coffee'],['1','office'],['7','manager'],['6','night'],['5','servers'],['6','hall'],['l','chase']]){
 await p.keyboard.press(k);await p.waitForTimeout(160);await shot(p,n)
 }
 await p.evaluate(()=>window.game.view(16,1.63,0,-Math.PI/2))
 await p.keyboard.down('w');await p.waitForTimeout(1200);await p.keyboard.up('w')
 const x=await p.evaluate(()=>window.game.camera.position.x)
 expect(x).toBeGreaterThan(17);expect(x).toBeLessThan(17.8)
})
test('story via physical interactions',async({page:p})=>{
 await p.goto('/?cinematic=1');await p.waitForFunction(()=>window.game)
 await p.keyboard.press('h')
 const at=async(x:number,z:number,yaw=0)=>{await p.evaluate(([x,z,a])=>window.game.view(x,1.6,z,a),[x,z,yaw]);await p.waitForTimeout(90)}
 const step=async(i:number)=>expect.poll(()=>p.evaluate(()=>window.game.s.step)).toEqual(i)
 const use=async(i:number)=>{expect(await p.evaluate(()=>window.game.focus())).toBe(i);await p.keyboard.press('e')}
 const pi=Math.PI
 await at(-12,4.95);await use(0);await p.getByText('Complete',{exact:true}).click();await step(1)
 await p.getByText(/Leave desk/).click()
 await at(-4,-7.72);await use(1);await step(2)
 await at(5,-3);await shot(p,'meeting');await p.waitForTimeout(5600);await step(3)
 await at(14,-.96);await use(10);await at(14,-5);await use(2);await step(4)
 await at(12,.81,pi);await use(12);await step(5)
 await at(14.55,3.55);await use(3);await step(6)
 await at(13,6.43,pi);await use(5);await step(7)
 await at(-12,4.97);await use(0);await p.getByText('Close final ticket').click();await step(8)
 await at(16.85,0,-pi/2);await use(7);await p.waitForTimeout(1600);await shot(p,'lift')
 await expect(p.locator('h2')).toHaveText('OUT OF OFFICE');await shot(p,'ending')
 await p.evaluate(()=>{let g=window.game;g.checkpoint();g.boss.place(-11.1,.6)})
 await expect(p.locator('h2')).toHaveText('PROMOTION');await p.waitForTimeout(600);await shot(p,'promotion')
 await p.evaluate(()=>{let g=window.game;g.checkpoint();g.s.sanity=0})
 await expect(p.locator('h2')).toHaveText('BURNOUT')
})
test('route coverage and sight',async({page:p})=>{
 await p.goto('/?cinematic=1');await p.waitForFunction(()=>window.game)
 const result=await p.evaluate(()=>{
 const g=window.game
 const blocked=!g.line({x:14,z:0},{x:14,z:-5})
 g.doors.forEach(d=>d.b.open=true)
 const ends=[[-12,5],[-13,-6],[-4,-8],[5,-3],[14,-5],[13,7],[4,5],[17,0],[0,0]].map(([x,z])=>{
 const end=g.route({x:-12,z:2},{x,z}).pop()
 return [x,z,end.x,end.z]
 })
 return {ends,blocked}
 })
 expect(result.blocked).toBeTruthy()
 for(const [x,z,u,v] of result.ends)expect([u,v]).toEqual([x,z])
})
test('trailer',async({page:p})=>{
 await p.goto('/?trailer=1');await p.locator('canvas').waitFor()
 await p.waitForTimeout(15700);await shot(p,'trailer')
 await expect(p.locator('h1')).toContainText('QUICK SYNC',{timeout:14000})
})
