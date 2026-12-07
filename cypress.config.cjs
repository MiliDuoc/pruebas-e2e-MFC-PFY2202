const { defineConfig } = require("cypress")

module.exports = defineConfig({
  e2e: {
    baseUrl: "http://localhost:5173/pruebas-e2e-MFC-PFY2202/",
    setupNodeEvents(on, config) {
      return config
    }
  }
})
