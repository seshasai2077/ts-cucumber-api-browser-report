import { Given, When, Then } from "@cucumber/cucumber";
import assert from "assert";
import { ApiService } from "../../src/apiService";
import { testData } from "../../src/testData";

let response: any;
let currentData: any;

Given('I load test data for {string}', async function (scenario: string) {
  currentData = testData[scenario];
  assert(currentData, `No test data found for ${scenario}`);
});

When('I send the API request', async function () {
  response = await ApiService.sendRequest(currentData);
  this.response = response;
});

Then('the response status should be {int}', function (expectedStatus: number) {
  assert.strictEqual(this.response.status, expectedStatus);
  // Attach formatted response body for HTML report
  this.attach(JSON.stringify(this.response.data, null, 2), "application/json");
});
