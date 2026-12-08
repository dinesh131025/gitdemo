const{ test, expect } = require('@playwright/test');
test ('Rahul shetty', async ({browser})=>
{
const context = await browser.newContext();
const page = await context.newPage();
const username = page.locator('#userEmail');
const login = page.locator('#login');
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
await username.fill("dineshedward5289@gmail.com");
await  page.locator('#userPassword').fill("Dinesh@123");
await login.click();

    const toast =  page.locator('#toast-container');
  await expect(toast).toContainText('Incorrect email or password');

    console.log(await toast.innerText());
    await username.fill("");
    await username.fill("dineshedward528@gmail.com");
    await login.click();
    //console.log(await page.locator(".card-body b").nth(0).textContent());
    //await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").last().waitFor();
console.log(await page.locator(".card-body b").allTextContents());







});
