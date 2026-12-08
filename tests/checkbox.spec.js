const{ test, expect } = require('@playwright/test');
test ('Rahul shetty', async ({browser})=>
{
const context = await browser.newContext();
const page = await context.newPage();
//const username = page.locator('#userEmail');
//const login = page.locator('#login');
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

const Documentlink = page.locator("[href*='documents-request']");

const [newPage] = await Promise.all ([

context.waitForEvent('page'),
Documentlink.click(),

])





//const dropdown =  page.locator("select.form-control");
//await dropdown.selectOption("consult");

//await page.locator(".checkmark").last().click();
//await expect (page.locator(".checkmark").last()).toBeChecked();
//console.log(await page.locator(".checkmark").last().isChecked());
//await page.locator("#okayBtn").click();
//await page.locator("#terms").click();

//await page.locator("#terms").uncheck();
//expect (await page.locator("#terms").isChecked()).toBeFalsy();




//await page.pause();

});
