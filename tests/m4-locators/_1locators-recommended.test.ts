import { test, expect } from '@playwright/test';

 test('Recommended built-in locators examples', async ({page}) =>{

    await page.goto('');

    const firstname = page.getByLabel('First name'); //returns locator object
    await firstname.fill('Sofia');
    await firstname.clear();

    await page.getByLabel('First name').fill('Katerina');

    await page.getByRole('button', {name: 'Register', exact: true}).click();

    const warning = page.getByText('Valid last name is requireddd');

    await expect(warning).toBeVisible();


});