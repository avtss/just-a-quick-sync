import {test,expect} from '@playwright/test'
test('Taskwell navigation and review workflow',async({page})=>{
 await page.goto('/')
 await page.getByText(/Start Shift/).click()
 await page.keyboard.press('e')
 await page.getByLabel('Status').selectOption({label:'Request review'})
 await expect(page.locator('.review')).toContainText('declined')
 await expect(page.locator('[data-id^="issue"]')).toHaveCount(1)
 await page.getByText('Complete',{exact:true}).click()
 await expect(page.locator('.reopen')).toContainText('Ticket reopened.')
 await expect(page.locator('[data-id^="issue"]')).toHaveCount(4)
 await page.screenshot({path:'shots-rc/scope.png'})
 await page.locator('[data-id="issue1"]').click()
 await expect(page.locator('article')).toContainText('Make the AI more AI.')
 for(const [id,copy] of [['Calendar','Post-sync'],['Mail','Shared assets'],['Chat','Manager']]){
 await page.locator('[data-id="'+id+'"]').click()
 await expect(page.locator('article')).toContainText(copy)
 }
 await page.locator('[data-id="issue0"]').click()
 await expect(page.locator('.reopen')).toContainText('Ticket reopened.')
 await page.locator('[data-id="Chat"]').click()
 await expect(page.locator('article')).toContainText('quick call')
})
