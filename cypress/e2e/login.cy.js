describe('Authentication Tests', () => {
  it('Should login successfully using Fixture data', () => {
  
    cy.fixture('user').then((userData) => {
      cy.login(userData.username, userData.password);
      cy.url().should('include', '/inventory.html'); 
    });
  });

  it('Should login using Environment Variables', () => {
    
    const user = Cypress.env('testEmail');
    const pass = Cypress.env('testPassword');
    
    cy.login(user, pass);
    cy.get('.title').should('have.text', 'Products');
  });
});