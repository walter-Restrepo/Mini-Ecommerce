describe('Carrito de compras', () => {
  beforeEach(() => {
    cy.visit('http://localhost:4200/login');
    cy.get('input[name="email"]').type('admin@prueba.com');
    cy.get('input[name="password"]').type('admin321');
    cy.get('button[type="submit"]').click();
    cy.url().should('include', '/admin');
  });

  it('debe mostrar el carrito', () => {
    cy.visit('http://localhost:4200/cart');
    cy.contains('Mi carrito').should('be.visible');
  });

  it('debe agregar producto y verlo en el carrito', () => {
    cy.visit('http://localhost:4200/catalog');
    cy.get('.card')
      .first()
      .within(() => {
        cy.get('button').click();
      });
    cy.contains('Producto agregado al carrito').should('be.visible');
    cy.visit('http://localhost:4200/cart');
    cy.get('.list-group-item').should('have.length.greaterThan', 0);
  });

  it('debe mostrar el total del carrito', () => {
    cy.visit('http://localhost:4200/cart');
    cy.contains('Total:').should('be.visible');
  });

  it('debe redirigir al login si no está autenticado', () => {
    cy.clearLocalStorage();
    cy.visit('http://localhost:4200/cart');
    cy.url().should('include', '/login');
  });
});
