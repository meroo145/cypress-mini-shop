describe('Flaky Test Resolution Showcase', () => {
  beforeEach(() => {
    const user = Cypress.env('testEmail');
    const pass = Cypress.env('testPassword');
    cy.login(user, pass);
  });

  it('Fixes flakiness by using smart assertions instead of hardcoded wait', () => {
    // بدلاً من استخدام cy.wait(5000) اللي بتبطئ الكود وممكن تفشل
    // بنستخدم الـ should built-in retry-ability عشان ننتظر الـ DOM بثبات
    cy.get('.inventory_item_name')
      .first()
      .should('be.visible')
      .and('contain', 'Sauce Labs Backpack'); 
  });
});