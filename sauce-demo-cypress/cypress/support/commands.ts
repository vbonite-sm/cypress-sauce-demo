/**
 * Custom Cypress Commands
 * Reusable commands for common test operations
 */

/**
 * Custom command to perform login
 * @param username - The username to login with
 * @param password - The password to login with
 */
Cypress.Commands.add('login', (username: string, password: string) => {
  cy.get('#user-name').clear().type(username);
  cy.get('#password').clear().type(password);
  cy.get('#login-button').click();
});

/**
 * Custom command to perform login with valid credentials from fixtures
 */
Cypress.Commands.add('loginWithValidCredentials', () => {
  cy.fixture('login-data').then((data) => {
    cy.login(data.validUser.username, data.validUser.password);
  });
});

/**
 * Custom command to verify user is on inventory page
 */
Cypress.Commands.add('verifyInventoryPage', () => {
  cy.url().should('include', '/inventory.html');
  cy.get('.inventory_item').should('have.length.gt', 0);
});

// Type definitions are in cypress.d.ts