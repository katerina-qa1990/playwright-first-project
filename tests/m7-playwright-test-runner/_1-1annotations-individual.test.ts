import { test, expect } from '@playwright/test';

//test.skip(); - unconditional skip, this have effect in all tests in the file

test.skip('Will not run', async ({page}) => {

    console.log("This should not be printed");
   
    });

test('Skip (un)conditionally', async ({page, browserName}) => {

    test.skip(browserName === 'chromium', 'Does not work on Chromium, ticket ABC-123'); //conditional skip

    test.skip(await page.getByTestId('someId').count() === 0, 'Skippimg because at least 1 element X must be present');
   
    });

    test.fixme('Fixme', async () => {   // declares test to be fixed and amd mark as skipped during execution
    });

    
    test('Will fail', async () => {  

        test.fail();   //the test should fail

        expect(3).toEqual(3);
    });
