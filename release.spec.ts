import {test,expect} from '@playwright/test'
test('Quick Call and HR',async({page:p})=>{
 await p.goto('/?cinematic=1')
 await p.waitForFunction(()=>window.game)
 await p.evaluate(()=>{
 const g=window.game
 g.view(5,1.64,-3,0)
 g.boss.place(-10,0,Math.PI/2)
 g.s.hud=true;g.advance(3)
 })
 await expect(p.locator('#call')).toContainText('Incoming Quick Call',{timeout:8500})
 await p.screenshot({path:'shots-rc/call.png'})
 await p.keyboard.press('n')
 await expect.poll(()=>p.evaluate(()=>window.game.boss.state)).toBe('Investigate')
 await p.waitForFunction(()=>window.game.boss.pos.x>-9)
 await p.evaluate(()=>window.game.advance(8))
 await expect(p.locator('#notice')).toContainText('Your mental health is our top priority.')
 await p.screenshot({path:'shots-rc/hr.png'})
})
test('Answer leaves protection intact',async({page:p})=>{
 await p.goto('/?cinematic=1')
 await p.waitForFunction(()=>window.game)
 await p.evaluate(()=>{const g=window.game;g.advance(3);g.s.callAt=g.s.time})
 await p.waitForFunction(()=>window.game.s.callUntil>0)
 await p.keyboard.press('y')
 expect(await p.evaluate(()=>window.game.s.peace>window.game.s.time&&window.game.s.callUntil===0)).toBe(true)
})
