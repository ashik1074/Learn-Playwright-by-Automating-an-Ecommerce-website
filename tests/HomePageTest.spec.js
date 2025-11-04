const {test, expect} = require('@playwright/test')

test('Home Page',async ({page})=>{
    await page.goto('https://www.demoblaze.com/');
    
    const pageTitle = await page.title();
    console.log('Page Title is: ', pageTitle); // Debugging line to print the title
    
    await expect(page).toHaveTitle('STORE'); // Assertion to check the title
    
    const pageURL = page.url();
    console.log('Page URL is: ', pageURL); // Debugging line to print the URL

    await expect(page).toHaveURL('https://www.demoblaze.com/'); // Assertion to check the URL
    await page.close();
})