const { register: registerCypressGrep } = require('@cypress/grep')
require('./commands')

registerCypressGrep()

// ---------------------------------------------------------------------------
// SEGURANÇA: nenhum teste envia dados para o site.
//
// O site está em produção. Enquanto os bugs do formulário de contato
// (BUG-03, 04 e 05) existirem, um envio com dados inválidos chegaria à empresa.
// Por isso, antes de TODO teste, qualquer requisição que envia dados
// (POST, PUT, PATCH, DELETE), para qualquer endereço, é respondida pelo próprio
// Cypress e nunca sai da máquina.
//
// As requisições bloqueadas ficam registradas no alias @envioBloqueado, e o
// teste de contato usa esse registro para saber se o formulário TENTOU enviar.
// ---------------------------------------------------------------------------
beforeEach(() => {
  cy.intercept({ method: /^(POST|PUT|PATCH|DELETE)$/, url: '**' }, (req) => {
    req.reply({ statusCode: 200, body: {} })
  }).as('envioBloqueado')
})
