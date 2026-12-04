// Casos: docs/casos-de-teste.md

const ERROS_DO_MAPA = /BillingNotEnabledMapError|Geocoding Service|InvalidValueError/i

const buscarLojas = (cidade) => {
  cy.get('input[placeholder*="CIDADE"]').clear().type(cidade)
  cy.contains('button', /^busca$/i).click()
  // A lista é carregada depois da busca. Cada loja tem um botão "Como chegar".
  cy.contains(/como chegar/i, { timeout: 20000 }).should('be.visible')
}

describe('Encontrar loja', () => {
  it(
    'CT-01: mapa carrega sem erros e as lojas do mapa respondem ao clique (BUG-01)',
    { tags: ['@smoke', '@regressao', '@bug-aberto'] },
    () => {
      const errosDoConsole = []

      // Erros do Google Maps não devem derrubar o teste no meio:
      // eles são registrados e conferidos no final, com uma mensagem clara.
      cy.on('uncaught:exception', (erro) => {
        errosDoConsole.push(erro.message)
        return false
      })

      cy.visit('/encontrar-loja', {
        onBeforeLoad(win) {
          const consoleErrorOriginal = win.console.error
          win.console.error = (...args) => {
            errosDoConsole.push(args.map(String).join(' '))
            consoleErrorOriginal.apply(win.console, args)
          }
        },
      })

      cy.get('.gm-style', { timeout: 20000 }).should('be.visible')

      // Alerta "Esta página não carregou o Google Maps corretamente"
      cy.contains(/não carregou o Google Maps corretamente|can't load Google Maps correctly/i)
        .should('not.exist')
      cy.contains(/for development purposes only/i).should('not.exist')

      buscarLojas('belo horizonte')

      // Clique em um marcador de loja.
      // ATENÇÃO: o seletor do marcador e o da janela com os dados da loja seguem o padrão
      // do Google Maps, mas não puderam ser confirmados, porque hoje os marcadores não
      // respondem ao clique (é o próprio BUG-01). Confirmar quando o bug for corrigido.
      cy.get('.gm-style [role="button"][title], .gm-style gmp-advanced-marker')
        .first()
        .click({ force: true })
      cy.get('.gm-style-iw', { timeout: 10000 }).should('be.visible')

      cy.then(() => {
        const errosDoMapa = errosDoConsole.filter((erro) => ERROS_DO_MAPA.test(erro))
        expect(errosDoMapa, 'erros do Google Maps no console').to.be.empty
      })
    },
  )

  // Cidades da busca original. Lojas que estavam com "null, 0, null, null":
  // - Belo Horizonte: Avenida Abilio Machado
  // - São Paulo: Shopping Anália Franco e Shopping Eldorado
  // O teste confere TODAS as lojas retornadas, não só essas 3.
  ;['belo horizonte', 'são paulo'].forEach((cidade) => {
    it(
      `CT-02: lojas de "${cidade}" exibem o endereço completo e o "Como chegar" é válido (BUG-02)`,
      { tags: ['@smoke', '@regressao', '@bug-aberto'] },
      () => {
        cy.visit('/encontrar-loja', {
          onBeforeLoad(win) {
            // "Como chegar" não deve abrir o Google Maps de verdade durante o teste.
            cy.stub(win, 'open').as('abrirMapa')
          },
        })

        buscarLojas(cidade)

        // Endereço: nenhuma loja da lista pode exibir "null".
        cy.get('main').invoke('text').should('not.match', /\bnull\b/i)

        // "Como chegar": o destino de cada loja não pode conter "null".
        // Se for um link, confere o endereço sem abrir. Se for um botão que chama
        // window.open, o clique é capturado pelo stub e o Google Maps não abre.
        cy.get('main')
          .find('a, button')
          .filter((_, el) => /como chegar/i.test(el.textContent))
          .should('have.length.greaterThan', 0)
          .each(($botao) => {
            const href = $botao.attr('href')
            if (href) {
              expect(href, 'link do "Como chegar"').not.to.match(/null/i)
            } else {
              cy.wrap($botao).click()
              cy.get('@abrirMapa').its('lastCall.args.0').should('not.match', /null/i)
            }
          })
      },
    )
  })
})
