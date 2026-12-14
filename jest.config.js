const path = require("path");

const projects = [
  ["email-report-v1", "Extensions/emailReportTask/Tasks/emailReportTask/emailReportTaskV1"],
  ["email-report-v2", "Extensions/emailReportTask/Tasks/emailReportTask/emailReportTaskV2"],
  ["pull-request-insights", "Extensions/pullRequestInsightsTask"]
];

module.exports = {
  projects: projects.map(([displayName, rootDir]) => ({
    displayName,
    rootDir,
    preset: "ts-jest",
    transform: {
      "^.+\\.jsx?$": "babel-jest"
    },
    moduleFileExtensions: ["ts", "tsx", "js", "json", "jsx", "node"],
    testPathIgnorePatterns: ["\\.d\\.ts$"],
    globals: {
      "ts-jest": {
        tsConfig: "<rootDir>/tsconfig.json",
        ...(displayName === "email-report-v2" ? { compiler: path.join(__dirname, rootDir, "node_modules/typescript") } : {})
      }
    }
  }))
};
