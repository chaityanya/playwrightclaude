import { test as base } from '@playwright/test';
import { LoginPage }          from '../pages/LoginPage.js';
import { AddEmployeePage }    from '../pages/AddEmployeePage.js';
import { PersonalDetailsPage } from '../pages/PersonalDetailsPage.js';
import { EmployeeListPage }   from '../pages/EmployeeListPage.js';

export const test = base.extend({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  addEmployeePage: async ({ page }, use) => {
    await use(new AddEmployeePage(page));
  },

  personalDetailsPage: async ({ page }, use) => {
    await use(new PersonalDetailsPage(page));
  },

  employeeListPage: async ({ page }, use) => {
    await use(new EmployeeListPage(page));
  },
});

export { expect } from '@playwright/test';
