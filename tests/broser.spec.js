const{test, expect} = require('@playwright/test');
test ('browser open', async ({browser})=>

{
const context = await browser.newContext();
const page = await context.newPage();
await page.goto("https://iris2-qa-c5fpfmf3dzcaafds.z01.azurefd.net/simplyfindv2/#/phi/login");

//  console.log(await page.title());
//  await expect(page).toHaveTitle("Google");
await page.locator("[autocomplete='username']").fill("vishal.manve@simplyphi.co.uk");

await page.locator("[autocomplete='new-password']").fill("123456");

await page.locator('#email').click();
//console.log( await expect(page.getByText('Invalid credential')).toBeVisible());

console.log(await page.locator("[bdcolor='rgba(0, 0, 0, 0.6)']").textContent());
});