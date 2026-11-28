import { test, expect } from '@playwright/test';

test('Request / Response Overview', async ({ page }) => {

        const response = await page.goto('');

        if (response === null) return;

        console.log(response.url());
        console.log(response.status());
        console.log(response.ok());
        expect(response.ok()).toBeTruthy();

        console.log(response.allHeaders()); //return as an object with properties and values (props:vals)
        console.log(await response.headersArray()); //return as an array

        console.log(await response.body()); //returns a promise of a buffer object (not immediatelly readable)
        console.log(await response.text()); //body returns as an json or html

        //console.log(await response.json()); //error if payload is not parsable JSON

        const request = response.request();
        console.log(await request.allHeaders());
        console.log(request.method());              //GET most of the time (e2e test)

});

test('Request / Response', async ({request}) => {
    const response = await request.get('https://api.github.com');

    console.log(response.ok());
    console.log(response.status());

    console.log(await response.headersArray());
    console.log(await response.json());

}); 
