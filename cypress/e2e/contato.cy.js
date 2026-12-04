// Casos: docs/casos-de-teste.md
//
// SEGURANÇA: nenhum destes testes envia dados para a Milky Moo.
// O bloqueio fica em cypress/support/e2e.js e vale para todos os testes.

const { dadosValidos, dadosInvalidos } = require('../fixtures/contato.json')

const preencherFormulario = (dados) => {
  cy.get('select[name="subject"]').select(dados.assunto)
  cy.get('input[name="name"]').clear().type(dados.nome)
  cy.get('input[name="email"]').clear().type(dados.email)
  cy.get('input[name="whatsapp"]').clear().type(dados.whatsapp)
  cy.get('textarea[name="message"]').clear().type(dados.mensagem)
}

const clicarEmEnviar = () => {
  cy.contains('form button[type="submit"]', /enviar/i).click()
}

describe('Contato: validação do formulário', () => {
  beforeEach(() => {
    cy.visit('/contato')
    cy.get('form').should('be.visible')
  })

  // CT-03, CT-04 e CT-05: mesmos passos, muda só o campo inválido.
  // Os dados ficam em cypress/fixtures/contato.json.
  dadosInvalidos.forEach(({ ct, bug, campo, rotulo, valor, descricao }) => {
    it(
      `${ct}: recusa ${descricao} (${bug})`,
      { tags: ['@regressao', '@bug-aberto'] },
      () => {
        preencherFormulario(dadosValidos)
        cy.get(`[name="${campo}"]`).clear().type(valor)

        clicarEmEnviar()

        cy.validacaoDeveAparecer(campo)
        cy.formularioNaoDeveTerSidoEnviado()
        cy.log(`Campo "${rotulo}" recusou o valor "${valor}"`)
      },
    )
  })
})
