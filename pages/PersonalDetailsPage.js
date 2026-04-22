import { xPath } from '../utils/xpathHelpers.js';

export class PersonalDetailsPage {
  constructor(page) {
    this.page = page;

    // Dynamic XPath — label-adjacent input field.
    // .first() required: Personal Details renders two elements with text "Employee Id"
    // so the XPath resolves to 2 inputs (strict-mode violation without the qualifier).
    this.employeeIdField = page.locator(xPath.textbox('Employee Id')).first();

    // Page header — structural CSS class, no visible label to anchor XPath
    this.pageHeader = page.locator('.orangehrm-main-title');

    // TC_030 — Nationality OXD custom dropdown trigger (<i> chevron icon)
    this.nationalityDropdown = page.locator(xPath.dropdown('Nationality'));

    // TC_030 — Save button; .first() because Personal Details has multiple Save buttons
    //          (one per section: Personal Details, Custom Fields, Attachments)
    this.saveButton = page.locator(xPath.button('Save')).first();

    // TC_030 — OXD dropdown options (shared list when any OXD select is open)
    this.dropdownOptions = page.locator('.oxd-select-option');

    // TC_030 — reads the currently selected text inside the Nationality OXD select
    this.nationalitySelectedText = page.locator(xPath.oxdSelectText('Nationality'));

    // TC_030 — success toast that appears after a successful Save operation
    this.successToast = page.locator('.oxd-toast');
  }

  async isOnPersonalDetailsPage() {
    return this.page.url().includes('viewPersonalDetails');
  }

  async waitForLoad() {
    // 1. Wait for URL to change — confirms navigation away from addEmployee.
    await this.page.waitForURL('**/viewPersonalDetails/**', { timeout: 15000 });
    // 2. Wait for network idle — OrangeHRM fetches employee data via API after navigation;
    //    without this the Employee ID field value is still empty when read.
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async getEmployeeId() {
    // Wait for the field to have a non-empty value before returning it
    await this.page.waitForFunction(
      () => {
        const inputs = document.querySelectorAll('.oxd-input-group input');
        return Array.from(inputs).some(i => i.value && i.value.trim() !== '');
      },
      { timeout: 10000 }
    );
    return await this.employeeIdField.inputValue();
  }

  async getHeaderText() {
    return await this.pageHeader.textContent();
  }

  // TC_030 — open Nationality OXD dropdown and click the matching option
  async selectNationality(nationality) {
    await this.nationalityDropdown.click();
    const option = this.dropdownOptions.filter({ hasText: nationality });
    await option.waitFor({ state: 'visible', timeout: 5000 });
    await option.click();
  }

  // TC_030 — click the first Save button and wait for the API call to complete
  async clickSave() {
    await this.saveButton.click();
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  // TC_030 — wait for the success toast and return its text content
  async getSuccessToastText() {
    await this.successToast.waitFor({ state: 'visible', timeout: 10000 });
    return await this.successToast.textContent();
  }

  // TC_030 — return the currently selected value shown in the Nationality OXD select
  async getNationalityText() {
    return await this.nationalitySelectedText.textContent();
  }
}
