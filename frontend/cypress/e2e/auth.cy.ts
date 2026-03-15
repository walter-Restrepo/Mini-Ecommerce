Cypress.config('defaultCommandTimeout', 8000);

describe('Autenticación', () => {
  beforeEach(() => {
    cy.visit('http://localhost:4200');
  });

  it('debe mostrar la página de login', () => {
    cy.visit('http://localhost:4200/login');
    cy.contains('Iniciar sesión').should('be.visible');
  });

  it('debe iniciar sesion correctamente como admin', () => {
    cy.visit('http://localhost:4200/login');
    cy.get('input[name="email"]').type('admin@prueba.com');
    cy.get('input[name="password"]').type('admin321');
    cy.intercept('POST', '**/auth/login').as('login');
    cy.get('button[type="submit"]').click();
    cy.wait('@login').its('response.statusCode').should('eq', 200);
  });

  it('debe mostrar error con credenciales incorrectas', () => {
    cy.visit('http://localhost:4200/login');
    cy.get('input[name="email"]').type('malo@test.com');
    cy.get('input[name="password"]').type('wrongpass');
    cy.get('button[type="submit"]').click();
    cy.contains('Credenciales incorrectas').should('be.visible');
  });

  it('debe registrar un nuevo usuario', () => {
    cy.visit('http://localhost:4200/register');
    cy.get('input[name="name"]').type('Usuario Test');
    cy.get('input[name="email"]').type(`test${Date.now()}@test.com`);
    cy.get('input[name="password"]').type('123456');
    cy.get('input[name="confirmPassword"]').type('123456');
    cy.intercept('POST', '**/auth/register').as('register');
    cy.get('button[type="submit"]').click();
    cy.wait('@register').its('response.statusCode').should('eq', 201);
  });
});
