/**
 * TypeScript definitions for custom Cypress commands
 * This enables autocomplete and type checking for custom commands
 */

declare namespace Cypress {
  interface Chainable {
    /**
     * Custom command to perform login
     * @param username - The username to login with
     * @param password - The password to login with
     * @example cy.login('standard_user', 'secret_sauce')
     */
    login(username: string, password: string): Chainable<void>;

    /**
     * Custom command to perform login with valid credentials from fixtures
     * @example cy.loginWithValidCredentials()
     */
    loginWithValidCredentials(): Chainable<void>;

    /**
     * Custom command to verify user is on inventory page
     * @example cy.verifyInventoryPage()
     */
    verifyInventoryPage(): Chainable<void>;
  }
}

export {};
