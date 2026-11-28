import { test, expect } from '@playwright/test';

test.beforeAll('Meaningful description', async () =>{
        newFunction();

});

test.beforeEach('Meaningful description', async ({page}) =>{
        console.log('Before each setup');
        page.goto('');
});

test('Test 1', async ({ page }) => {      
        console.log('Test 1');
        await expect(page.getByRole('button')).toHaveCount(3);
});

test('Test 2', async ({ page }) => {      
        console.log('Test 2');
        await expect(page.getByRole('checkbox')).toHaveCount(1);
});

test.afterEach('Meaningful description', async ({page}) =>{
        console.log('After each cleanup');

});

test.afterAll('Meaningful description', async () =>{
        console.log('After All cleanup');
});

function newFunction() {
        console.log('Before All setup');
}
