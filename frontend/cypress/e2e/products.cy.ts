Cypress.config('defaultCommandTimeout', 8000);

describe('Catalogo de productos', () => {
  it('debe mostrar el catalogo de productos', () => {
    cy.visit('http://localhost:4200/catalog');
    cy.contains('Catalogo de productos').should('be.visible');
    cy.get('.card').should('have.length.greaterThan', 0);
  });

  it('debe mostrar precio y stock de cada producto', () => {
    cy.visit('http://localhost:4200/catalog');
    cy.get('.card')
      .first()
      .within(() => {
        cy.get('.text-primary').should('be.visible');
        cy.contains('Stock').should('be.visible');
      });
  });

  it('debe mostrar mensaje al agregar sin login', () => {
    cy.visit('http://localhost:4200/catalog');
    cy.get('.card')
      .first()
      .within(() => {
        cy.get('button').click();
      });
    cy.contains('sesion', { timeout: 6000 }).should('be.visible');
  });

  it('debe agregar producto al carrito con login', () => {
    cy.visit('http://localhost:4200/login');
    cy.get('input[name="email"]').type('admin@prueba.com');
    cy.get('input[name="password"]').type('admin321');
    cy.intercept('POST', '**/auth/login').as('login');
    cy.get('button[type="submit"]').click();
    cy.wait('@login').its('response.statusCode').should('eq', 200);
    cy.visit('http://localhost:4200/catalog');
    cy.intercept('POST', '**/cart/add').as('addCart');
    cy.get('.card')
      .first()
      .within(() => {
        cy.get('button').click();
      });
    cy.wait('@addCart').its('response.statusCode').should('eq', 200);
  });
});
