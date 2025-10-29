/**
 * SauceDemo Login Tests
 * Tests for login functionality on the SauceDemo website
 */

describe('SauceDemo Login Tests', () => {
  let loginData: any;

  before(() => {
    // Load test data fixture once before all tests
    cy.fixture('login-data').then((data) => {
      loginData = data;
    });
  });

  beforeEach(() => {
    cy.visit('/');
  });

  describe('Successful Login', () => {
    it('should log in with valid credentials and redirect to inventory page', () => {
      // Use custom command with data from fixtures
      cy.login(loginData.validUser.username, loginData.validUser.password);

      // Verify successful login and navigation to inventory page
      cy.verifyInventoryPage();
    });

    it('should log in using loginWithValidCredentials command', () => {
      // Alternative: Use the convenience command that loads credentials internally
      cy.loginWithValidCredentials();

      // Verify successful login
      cy.verifyInventoryPage();
    });
  });

  describe('Failed Login', () => {
    it('should display error message for invalid credentials', () => {
      // Attempt login with invalid credentials
      cy.login(loginData.invalidUser.username, loginData.invalidUser.password);

      // Verify error message is displayed
      cy.get('[data-test="error"]')
        .should('be.visible')
        .and('contain', loginData.errorMessages.invalidCredentials);
    });

    it('should not navigate away from login page on failed login', () => {
      // Attempt login with invalid credentials
      cy.login(loginData.invalidUser.username, loginData.invalidUser.password);

      // Verify still on login page
      cy.url().should('eq', Cypress.config().baseUrl + '/');
    });
  });
});  