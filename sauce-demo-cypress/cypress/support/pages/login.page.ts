/**
 * Login Page Object
 * Contains all selectors and methods for interacting with the login page
 */
export class LoginPage {
  // Selectors
  static readonly selectors = {
    usernameInput: '#user-name',
    passwordInput: '#password',
    loginButton: '#login-button',
    errorMessage: '[data-test="error"]',
  };

  // Navigation
  static visit(): void {
    cy.visit('/');
  }

  // Actions
  static enterUsername(username: string): void {
    cy.get(this.selectors.usernameInput).clear().type(username);
  }

  static enterPassword(password: string): void {
    cy.get(this.selectors.passwordInput).clear().type(password);
  }

  static clickLoginButton(): void {
    cy.get(this.selectors.loginButton).click();
  }

  static login(username: string, password: string): void {
    this.enterUsername(username);
    this.enterPassword(password);
    this.clickLoginButton();
  }

  // Assertions
  static verifyErrorMessage(expectedMessage: string): void {
    cy.get(this.selectors.errorMessage).should('be.visible').and('contain', expectedMessage);
  }
}
