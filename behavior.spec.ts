import {test,expect} from '@playwright/test'
test('solid door, pursuit, pre-final catch, recovery and headphones',async({page:p})=>{
 await p.goto('/?cinematic=1')
 await p.waitForFunction(()=>window.game)
 const hidden=await p.evaluate(()=>{
 const g=window.game
 g.s.step=3;g.checkpoint();g.s.peace=0
 g.view(14,1.63,-4,Math.PI);g.boss.place(14,0);g.ai(.016)
 return g.boss.state
 })
 expect(hidden).not.toBe('Suspicious')
 expect(hidden).not.toBe('Chase')
 await p.evaluate(()=>{const g=window.game;g.doors[0].b.open=true})
 await p.waitForFunction(()=>window.game.boss.state==='Chase',null,{timeout:5000})
 await p.waitForFunction(()=>window.game.s.mode==='cut',null,{timeout:7000})
 await p.waitForFunction(()=>window.game.s.mode==='play',null,{timeout:5000})
 expect(await p.evaluate(()=>window.game.s.step)).toBe(3)
 await p.evaluate(()=>{const g=window.game;g.view(-15.27,1.6,5.63,0);g.s.talking=true;g.guy.place(-14,6)})
 await p.keyboard.press('e')
 expect(await p.evaluate(()=>[window.game.s.phones,window.game.s.talking])).toEqual([true,false])
})
test('follow around a partition',async({page:p})=>{
 await p.goto('/?cinematic=1');await p.waitForFunction(()=>window.game)
 const end=await p.evaluate(()=>{
 const {boss,free}=window.game
 boss.place(-7,-3.3)
 for(let i=0;i<500;i++){
 boss.follow({x:-7,z:0},2,1/60,i/60)
 if(!free(boss.pos.x,boss.pos.z))return 'hit wall'
 }
 return Math.hypot(boss.pos.x+7,boss.pos.z)
 })
 expect(end).toBeLessThan(.5)
})
