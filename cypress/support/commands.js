// Ferramentas de análise e publicidade também fazem POST (ex.: Google Analytics).
// Elas são bloqueadas junto, mas não contam como "tentativa de envio do formulário".
const DOMINIOS_DE_ANALYTICS =
  /google-analytics\.com|googletagmanager\.com|doubleclick\.net|facebook\.(com|net)|clarity\.ms|hotjar\.(com|io)|tiktok\.com/i

/**
 * Retorna as requisições de envio de dados bloqueadas no teste atual,
 * sem contar as de analytics.
 */
Cypress.Commands.add('tentativasDeEnvio', () => {
  return cy.get('@envioBloqueado.all').then((interceptacoes) =>
    interceptacoes.filter((i) => !DOMINIOS_DE_ANALYTICS.test(i.request.url)),
  )
})

/**
 * Garante que o formulário não tentou enviar dados.
 */
Cypress.Commands.add('formularioNaoDeveTerSidoEnviado', () => {
  cy.tentativasDeEnvio().should((envios) => {
    const urls = envios.map((e) => `${e.request.method} ${e.request.url}`)
    expect(urls, 'requisições de envio de dados (bloqueadas pelo Cypress)').to.be.empty
  })
  cy.contains(/formulário enviado com sucesso/i).should('not.exist')
})

/**
 * Garante que o formulário mostrou um erro de validação.
 *
 * O teste não depende de COMO o site vai mostrar o erro depois da correção.
 * Ele aceita qualquer uma destas formas:
 * - o campo marcado como inválido (aria-invalid ou validação nativa do HTML);
 * - uma mensagem de erro dentro do grupo do campo;
 * - uma notificação de erro (toast).
 *
 * @param {string} [nomeDoCampo] atributo name do campo. Sem ele, vale um erro em qualquer campo.
 */
Cypress.Commands.add('validacaoDeveAparecer', (nomeDoCampo) => {
  const seletor = nomeDoCampo
    ? `form [name="${nomeDoCampo}"]`
    : 'form input, form textarea, form select'

  cy.get('body').should(($body) => {
    const campos = $body.find(seletor).toArray()

    const algumCampoComErro = campos.some((campo) => {
      const marcadoInvalido = campo.getAttribute('aria-invalid') === 'true'
      const invalidoNativo = typeof campo.checkValidity === 'function' && !campo.checkValidity()
      const mensagemNoGrupo =
        Cypress.$(campo)
          .closest('[role="group"]')
          .find('.chakra-form__error-message, [role="alert"]')
          .filter(':visible').length > 0
      return marcadoInvalido || invalidoNativo || mensagemNoGrupo
    })

    const toastDeErro = $body.find('.Toastify__toast--error, .Toastify__toast--warning').length > 0

    expect(
      algumCampoComErro || toastDeErro,
      nomeDoCampo
        ? `erro de validação no campo "${nomeDoCampo}"`
        : 'erro de validação em algum campo do formulário',
    ).to.be.true
  })
})

/**
 * Retorna true se o elemento estiver dentro da área visível da janela.
 */
Cypress.Commands.add('estaNaAreaVisivel', { prevSubject: 'element' }, ($el) => {
  return cy.window().then((win) => {
    const { top, bottom } = $el[0].getBoundingClientRect()
    return bottom > 0 && top < win.innerHeight
  })
})
