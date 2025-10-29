import { defineConfig } from 'cypress';
import createBundler from '@bahmutov/cypress-esbuild-preprocessor';
import { addCucumberPreprocessorPlugin } from '@badeball/cypress-cucumber-preprocessor';
import { createEsbuildPlugin } from '@badeball/cypress-cucumber-preprocessor/esbuild';

export default defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      const bundler = createBundler({
        plugins: [createEsbuildPlugin(config)],
      });
      on('file:preprocessor', bundler);
      addCucumberPreprocessorPlugin(on, config);
      return config;
    },
    // Support both .feature files (BDD) and .cy.ts files (standard Cypress)
    specPattern: 'cypress/e2e/**/*.{feature,cy.ts,cy.js}',
    baseUrl: 'https://www.saucedemo.com/',

    // Performance and stability optimizations
    viewportWidth: 1280,
    viewportHeight: 720,
    video: false, // Disable video recording for faster test runs
    screenshotOnRunFailure: true,

    // Timeout configurations
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 30000,
    requestTimeout: 10000,

    // Retry configuration for flaky tests
    retries: {
      runMode: 2, // Retry failed tests twice in CI
      openMode: 0, // Don't retry in interactive mode
    },

    // Browser launch options
    chromeWebSecurity: false, // Disable web security for easier testing

    // Experiment optimizations
    experimentalMemoryManagement: true, // Better memory management
  },
});
