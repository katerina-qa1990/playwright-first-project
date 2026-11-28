import { test, expect } from '@playwright/test';

const name = 'Sofia';

test('Storage - test from the UI perspective', async ({ page }) => {

    await page.goto('/');

    const input = page.getByLabel('First name');
    await input.fill(name);
    await page.reload();
    await expect(input).toHaveValue('');

    input.fill(name);
    await page.getByRole('button', { name: 'Save Input'}).click();
    await page.reload();
    await expect(input).toHaveValue(name);
    
});

test('Local Storage', async ({ page }) => {

    await page.goto('/');
    page.getByLabel('First name').fill(name);
    await page.getByRole('button', { name: 'Save Input'}).click();

    const storage = await page.context().storageState();

    console.log(storage.cookies);
    console.log(storage.origins[0].localStorage) //local storage under origins first element / no ways to set or clear the state?
    
});

test('Session (or Local) Storage', async ({ page }) => {

    await page.goto('/');

    const input = page.getByLabel('First name');
    input.fill(name);
    await page.getByRole('button', { name: 'Save Input'}).click();

    const storage = await page.evaluate(() => window.localStorage);  //invoke javascript, place it in evaluate function, get the local storage from the global window object 
    console.log(storage);

    //clear
    await page.evaluate(() => window.localStorage.clear());
    await page.reload();
    await expect(input).toHaveValue('');

    //set
    await page.evaluate(setLocalStorage);
    await page.reload();
    await expect(input).toHaveValue('Katerina');
    
});

function setLocalStorage() {
    localStorage.setItem('firstName', 'Katerina');
}


