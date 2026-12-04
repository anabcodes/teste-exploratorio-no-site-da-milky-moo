// Casos: docs/casos-de-teste.md
//
// CT-07 (modal não fecha ao clicar fora) não foi automatizado: fica só como reteste manual.

const TOLERANCIA_DE_ROLAGEM_PX = 150

describe('Cardápio (mobile)', () => {
  beforeEach(() => {
    // Simula um celular pela largura da tela. Não substitui o teste em um celular real.
    cy.viewport('iphone-x')
  })

  it(
    'CT-06: "Voltar para o cardápio" retorna ao mesmo ponto da lista (BUG-06)',
    { tags: ['@regressao', '@bug-aberto'] },
    () => {
      cy.visit('/cardapio')

      cy.get('a[href^="/cardapio/"]')
        .should('have.length.greaterThan', 10)
        .then(($milkshakes) => {
          // Um milkshake de 60% da lista: longe do topo, como no passo 2 do caso.
          const $alvo = $milkshakes.eq(Math.floor($milkshakes.length * 0.6))
          const destino = $alvo.attr('href')

          // O deslocamento evita que o item fique escondido sob o menu fixo do topo.
          cy.wrap($alvo).scrollIntoView({ offset: { top: -200, left: 0 } })
          cy.window().its('scrollY').should('be.greaterThan', 500).as('posicaoNaLista')

          cy.wrap($alvo).click()
          cy.location('pathname').should('eq', destino)

          cy.contains(/voltar para o cardápio/i).click()
          cy.location('pathname').should('eq', '/cardapio')

          cy.get('@posicaoNaLista').then((posicaoAntes) => {
            cy.window()
              .its('scrollY')
              .should((posicaoDepois) => {
                expect(
                  Math.abs(posicaoDepois - posicaoAntes),
                  `distância da posição original (antes: ${posicaoAntes}px)`,
                ).to.be.lessThan(TOLERANCIA_DE_ROLAGEM_PX)
              })
          })

          cy.get(`a[href="${destino}"]`).estaNaAreaVisivel().should('eq', true)
        })
    },
  )
})
