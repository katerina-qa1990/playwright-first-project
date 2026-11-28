import { test } from '@playwright/test';

test.use({     //configuration that applies for all tests in a file
    //geolocation, httpcredentials, viewport, baseurl, javaScriptEnabled, screenshot, video...
    actionTimeout: 3000,                           //corresponds to browser.newContext()
    navigationTimeout: 5000,
    launchOptions: {slowMo: 2000, headless: true}, //browserType.launch() <- corresponds to
    timezoneId: 'America/New_York'
});

test('Test 1', async ({ page }) => {
    await page.goto('');
    const zone = await getTimeZone(page);
    console.log(zone);
});

test.describe('Group Title', () => {

    test.use({
        timezoneId: 'America/Toronto'             //closer to the test wins
    });           //configuration only for this group of files

    test('Test 2', async ({ page}) => {
        await page.goto('');
        const zone = await getTimeZone(page);
        console.log(zone);
    
    });
});

async function getTimeZone(page){
    return await page.evaluate(() => Intl.DateTimeFormat().resolvedOptions().timeZone);
}