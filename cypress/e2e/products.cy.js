describe('Dashboard & Product Management', () => {
  
  // استخدام cy.session لحفظ حالة الدخول قبل كل اختبار (Step 5)
  beforeEach(() => {
    cy.session('loginSession', () => {
      const user = Cypress.env('testEmail');
      const pass = Cypress.env('testPassword');
      cy.login(user, pass);
    });
    // زيارة الـ dashboard مباشرة لأن الجلسة محفوظة
    cy.visit('/inventory.html', { failOnStatusCode: false });
  });

  it('Should intercept product assets and load dashboard', () => {
    // نراقب طلب الصور الخاص بالمنتجات (Step 4)
    cy.intercept('GET', '**/static/media/**').as('getAssets');
    
    cy.get('.inventory_item').should('have.length.at.least', 1);
    
    // الانتظار للتأكد من تحميل الـ Assets بنجاح
    cy.wait('@getAssets');
  });

  it('Should add product to cart using custom command', () => {
    cy.addFirstProductToCart(); // استخدام الكاستم كوماند التاني
    cy.get('.shopping_cart_badge').should('have.text', '1'); // التأكد من الإضافة للسلة
  });
});