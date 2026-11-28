import { test, expect } from '@playwright/test';

test('Fill test', async ({ page }) => {

    await page.goto('/');
    await page.getByLabel('First name').fill('Andrejs');

    await page.getByLabel('Date of birth').fill('2023-10-10'); //international standard for dates year-month-date

}
);

test('Click demo', async ({ page }) => {

    await page.goto('/');
    const btn =  page.getByRole('button', { name: 'Register'});

    //example how to add 5 items in the shopping basket
    //option 1
    await btn.click();
    await btn.click();
    await btn.click();
    // ...

    //option 2
    for (let i = 0; i < 5; i ++){
        await btn.click();
    }

    //option 3
    await btn.click({clickCount: 5});

    await btn.click({button: 'right'});

    await btn.dblclick();
}
);

