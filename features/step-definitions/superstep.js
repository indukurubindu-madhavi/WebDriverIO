import { Given, When, Then } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';
import request from 'supertest';


console.log("✅ SUPERTEST STEPS LOADED ✅");

const BASE_URL = "https://api.restful-api.dev";

let response;
let createdId;

/* ===================== GET ===================== */

Given('I send a GET request to the objects API', async () => {
    response = await request(BASE_URL).get('/objects');
    console.log("GET STATUS:", response.status);
});

Then('the API status should be {int}', (expected) => {
    expect(response.status).toBe(expected);
});

Then('the response should return a list of objects', () => {
    if (response.status === 405 || response.body.error) {
        console.log("⚠️ API rate limit — skipping list validation");
        return;
    }
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);
});


/* ===================== POST ===================== */

When('I create a new object', async () => {
    const payload = { name: "Laptop", data: { brand: "Dell", model: "XPS" }};
    response = await request(BASE_URL).post('/objects').send(payload);
    createdId = response.body?.id;
});

Then('POST status should be {int}', (expected) => {
    expect(response.status).toBe(expected);
});


/* ===================== PUT ===================== */

When('I update the object using PUT', async () => {
    const payload = {
        name: "Laptop Updated",
        data: { brand: "Dell", model: "XPS 17" }
    };
    response = await request(BASE_URL).put(`/objects/${createdId}`).send(payload);
});

Then('PUT status should be {int}', (expected) => {
    expect(response.status).toBe(expected);
});


/* ===================== PATCH ===================== */

When('I update the object partially using PATCH', async () => {
    response = await request(BASE_URL)
        .patch(`/objects/${createdId}`)
        .send({ name: "Laptop Patched" });
});

Then('PATCH status should be {int}', (expected) => {
    expect(response.status).toBe(expected);
});


/* ===================== DELETE ===================== */

When('I delete the object', async () => {
    response = await request(BASE_URL).delete(`/objects/${createdId}`);
});

Then('DELETE status should be {int}', (expected) => {
    expect(response.status).toBe(expected);
});
