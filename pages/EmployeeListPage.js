import { xPath } from '../utils/xpathHelpers.js';

export class EmployeeListPage {
  constructor(page) {
    this.page = page;

    // Dynamic XPath — label-adjacent autocomplete input.
    // .first() required: OrangeHRM's autocomplete component renders two inputs inside
    // the same container (visible display input + internal value input), so the XPath
    // resolves to 2 elements. .first() consistently targets the visible search input.
    this.employeeNameInput = page.locator(xPath.textbox('Employee Name')).first();

    // Autocomplete suggestion list — OXD framework class, no label to anchor XPath
    this.autocompleteSuggestions = page.locator('.oxd-autocomplete-option');

    // Dynamic XPath — button matched by visible text
    this.searchButton = page.locator(xPath.button('Search'));

    // Result table rows (excluding header row)
    this.resultRows = page.locator('.oxd-table-body .oxd-table-row');

    // First result row — 2nd cell is the name column
    this.firstResultNameCell = page.locator(
      '.oxd-table-body .oxd-table-row:first-child .oxd-table-cell:nth-child(2)'
    );

    this.noRecordsMessage = page.getByText('No Records Found');

    // TC_018 — Employee Id text field in the filter panel (plain text input, not autocomplete)
    // .first() added defensively: consistent with other 'Employee Id' locators in this project
    this.employeeIdSearchInput = page.locator(xPath.textbox('Employee Id')).first();

    // TC_022 — Employment Status OXD custom dropdown trigger (<i> chevron icon)
    this.employmentStatusDropdown = page.locator(xPath.dropdown('Employment Status'));

    // Shared OXD dropdown option list — appears when any OXD select is opened
    this.dropdownOptions = page.locator('.oxd-select-option');
  }

  async navigate() {
    await this.page.goto('/web/index.php/pim/viewEmployeeList');
  }

  async typeAndSelectEmployeeName(name) {
    await this.employeeNameInput.click();
    // pressSequentially triggers OrangeHRM's autocomplete API call per keystroke
    await this.employeeNameInput.pressSequentially(name, { delay: 100 });

    // Wait for all intermediate autocomplete API calls to settle
    await this.page.waitForLoadState('networkidle');

    // Wait for the correct suggestion to appear (full name match)
    const matchingOption = this.autocompleteSuggestions.filter({ hasText: name }).first();
    await matchingOption.waitFor({ state: 'visible', timeout: 10000 });

    // IMPORTANT: Mouse click updates the display text but not Vue's internal reactive
    // model (the employee ID reference used by the Search filter).
    // Keyboard navigation (ArrowDown → Enter) reliably triggers Vue's selection handler.
    await this.page.keyboard.press('ArrowDown');
    await this.page.keyboard.press('Enter');

    // Allow Vue to commit the selection into its filter model before Search fires
    await this.page.waitForTimeout(500);
  }

  async clickSearch() {
    await this.searchButton.click();
    // Wait for the table to re-render after search
    await this.page.waitForLoadState('networkidle');
  }

  async getResultCount() {
    return await this.resultRows.count();
  }

  async getFirstResultName() {
    return await this.firstResultNameCell.textContent();
  }

  async getFirstResultRowText() {
    return await this.resultRows.first().textContent();
  }

  // TC_018 — type an Employee ID into the filter panel's Employee Id field
  async enterEmployeeIdSearch(id) {
    await this.employeeIdSearchInput.fill(id);
  }

  // TC_022 — open the Employment Status OXD dropdown and select the matching option
  async selectEmploymentStatus(status) {
    await this.employmentStatusDropdown.click();
    const option = this.dropdownOptions.filter({ hasText: status });
    await option.waitFor({ state: 'visible', timeout: 5000 });
    await option.click();
  }
}
