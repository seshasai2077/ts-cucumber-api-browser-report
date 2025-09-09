const reporter = require("cucumber-html-reporter");
const path = require("path");

const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
const outputFile = path.join("reports", `cucumber_report_${timestamp}.html`);

const options = {
  theme: "bootstrap",
  jsonFile: "reports/cucumber_report.json",
  output: outputFile,
  reportSuiteAsScenarios: true,
  launchReport: true,
  metadata: {
    "App Version": "1.0.0",
    "Test Environment": "QA",
    "Platform": "Windows 11",
    "Executed By": "Automation"
  }
};

reporter.generate(options);
console.log("✅ Report generated:", outputFile);

reporter.generate(options);
console.log("HTML report generated and opened in browser: reports/cucumber_report.html");
