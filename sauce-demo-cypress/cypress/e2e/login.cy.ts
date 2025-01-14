describe('SauceDemo Login Tests', () => {
    beforeEach(() => {
      cy.visit('/');
    });
  
    it('Logs in with valid credentials', () => {
      cy.get('#user-name').type('standard_user');
      cy.get('#password').type('secret_sauce');
      cy.get('#login-button').click();
  
      // Assertions
      cy.url().should('include', '/inventory.html');
      cy.get('.inventory_item').should('have.length.gt', 0);
    });
  
    it('Displays an error for invalid credentials', () => {
      cy.get('#user-name').type('invalid_user');
      cy.get('#password').type('wrong_password');
      cy.get('#login-button').click();
  
      // Assertions
      cy.get('[data-test="error"]').should('contain', 'Epic sadface: Username and password do not match any user in this service');
    });
  });  