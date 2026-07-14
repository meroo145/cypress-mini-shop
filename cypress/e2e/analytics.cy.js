describe('Analytics Test Suite', () => {
  it('Should track page analytics', () => {
    cy.visit('https://example.cypress.io/commands/location');
    cy.location('protocol').should('eq', 'https:');
  });
});