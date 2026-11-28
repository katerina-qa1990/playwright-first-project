import { test, expect } from '@playwright/test';

 test('Generic locators examples', async ({page}) =>{

    await page.goto('/');
    
    await page.locator('.needs-validation label[for="firstName"]').fill('Andrejs'); //using css selector
    await page.locator('//form//button[2]').click(); //using xpath
    
    await expect(page.getByText('Valid last name is required')).toBeVisible();



});