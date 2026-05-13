import { test as base, expect } from '@playwright/test';
import { SauceDemoApp } from '../pages/SauceDemoApp.js';

const test = base.extend({
  app: async ({ page }, use) => {
    await use(new SauceDemoApp(page));
  },
});

export { test, expect };
export default test;
