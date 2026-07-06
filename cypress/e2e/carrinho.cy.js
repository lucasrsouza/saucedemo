describe('Sacola de compras - SauceDemo', () => {
  beforeEach(() => {
    cy.login('standard_user', 'secret_sauce')
  })

  it('deve exibir 2 no ícone do carrinho ao adicionar dois produtos distintos', () => {
    cy.url().should('include', '/inventory.html')
    cy.get('.inventory_list').should('be.visible')

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()

    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()

    cy.get('[data-test="shopping-cart-badge"]')
      .should('be.visible')
      .and('have.text', '2')
  })
})
