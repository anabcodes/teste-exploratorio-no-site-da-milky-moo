const { defineConfig } = require('cypress')
const { plugin: cypressGrepPlugin } = require('@cypress/grep/plugin')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://milkymoo.com.br',
    specPattern: 'cypress/e2e/**/*.cy.js',
    viewportWidth: 1366,
    viewportHeight: 768,
    // O site está em produção e carrega Google Maps e vídeos: tempos maiores evitam falsos negativos.
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 60000,
    // Não repete testes que falham: aqui uma falha é um bug, não instabilidade.
    retries: 0,
    video: false,
    screenshotOnRunFailure: true,
    setupNodeEvents(on, config) {
      cypressGrepPlugin(config)
      return config
    },
  },
})
