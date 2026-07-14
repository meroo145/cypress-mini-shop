const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://www.saucedemo.com", 
    setupNodeEvents(on, config) {
     
    },
    reporter: "mochawesome",
    reporterOptions: {
      reportDir: "cypress/reports",
      overwrite: false,
      html: false,
      json: true
    },
    env: {
     
      testEmail: "standard_user", 
      testPassword: "secret_sauce"
    }
  },
});