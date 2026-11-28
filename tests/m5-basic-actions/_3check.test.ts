import { test, expect } from '@playwright/test';

test('Check test', async ({ page }) => {

    await page.goto('');
    
    const checkbox = page.getByRole('checkbox');
    const textarea = page.locator('#textareaaaa');
    const message = 'msg';

    await checkbox.check();
    await textarea.fill(message);

    //await expect(textarea).toContainText(message); // this failed because toContainText is for text in div
    await expect(textarea).toHaveValue(message);
}
);