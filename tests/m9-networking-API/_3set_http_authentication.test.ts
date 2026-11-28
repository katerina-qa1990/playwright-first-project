import { expect, test} from '@playwright/test';

// 1) Create repo via web API
// 2) Go to UI and check it exists

const REPO = 'Playwright-Test-Repo6';

test.use({
    baseURL: 'https://api.github.com/',
      //  extraHTTPHeaders: {

      //      'Accept': 'application/vnd.github.v3+json',
      //      'Authorization': `token `

    //},
})

test.beforeEach('Create repo', async ({ request }) => {                            //API layer part

   const response = await request.post('user/repos', {
        headers: {
            'Accept': 'application/vnd.github.v3+json',
            'Authorization': `token `
        },
        data: {
            name: REPO
        }
    });

    expect(response.ok()).toBeTruthy();

});

test('Work with newly created repo', async ({ page }) => {                       //UI level
    await page.goto('https://github.com/katerina-qa1990?tab=repositories');
    await expect(page.getByRole('link', { name: REPO })).toHaveCount(1);

    // other actions with a clean, new repo

});

test.afterEach('Delete repo', async ({ request }) => {

    const response = await request.delete(`/repos/katerina-qa1990/${REPO}`, {
        headers: {
            'Accept': 'application/vnd.github.v3+json',
            'Authorization': `token `
        }
    });

    //console.log(response.status(), await response.text());
    //console.log(response.headers()['x-oauth-scopes']);

    expect(response.ok()).toBeTruthy();
    expect(response.status() === 204);

});