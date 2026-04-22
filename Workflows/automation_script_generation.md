# Automation Script Generation Workflow

This workflow must be followed every time automation scripts are to be created from functional test cases.
It ensures scripts are modular, reusable, data-driven, and traceable to functional test case IDs.

---

## Rule 0 — Hard Gate: Never Start Writing Scripts Without Preparation

Before writing a single line of automation code:
- Read the functional test case(s) being automated
- Read the relevant business requirements for context
- Read `TestData/TestData.json` in full to understand available test data
- Check existing `pages/`, `fixtures/`, and `utils/` for reusable code

Do NOT begin scripting until all four inputs above are read and understood. No exceptions.

---

## Rule 1 — Pre-Script Analysis

After reading all inputs (Rule 0), perform and present the following analysis before writing any code:

**1.1 Test Case Mapping**
For each functional test case being automated, identify:
- The functional test case ID (IDC_TC_*)
- The screens/pages involved
- The user actions to perform (clicks, form fills, navigation)
- The assertions to make (Expected Result column from the test case)
- The test data fields required (names of values needed, not the values themselves)

**1.2 Test Data Availability Check**
For every data field identified in 1.1, check `TestData/TestData.json`:
- Mark each field as FOUND or NOT FOUND
- If ANY required field is NOT FOUND → STOP. Ask the user to provide the missing data before continuing. Do not proceed with hardcoded values.
- Document the exact JSON path for each field that is FOUND (e.g., `testData.user.profile.Recruitment.RecordInput[0].FirstName`)

**1.3 Reusability Assessment**
Check existing project files:
- `pages/` — is there an existing Page Object for each screen involved? Can an existing one be extended?
- `fixtures/` — is there an existing fixture for the required test setup?
- `utils/` — is there an existing helper for test data loading, date formatting, or other needed operations?

Report what exists and will be reused, and what is new and must be created.

**1.4 Files to Create or Modify**
List every file that will be created or modified, with its path and purpose, before writing any code.

Present this analysis to the user. Then proceed.

---

## Rule 2 — Test Data Rules (Non-Negotiable)

These rules apply to every script generated. No exceptions.

1. **Never hardcode test data** — no inline strings for names, emails, dates, IDs, URLs, passwords, or any domain value that belongs to a test scenario.
2. **Always load from TestData.json** — use the `utils/testDataLoader.js` utility to read data at the start of each test or fixture.
3. **If data is missing** — stop immediately and ask the user: _"The following data fields are needed but not found in TestData/TestData.json: [list fields]. Please provide these values so I can add them to the data file before generating the script."_
4. **Add missing data to TestData.json first** — once the user provides values, update `TestData/TestData.json` with the new fields, then proceed to write the script.
5. **Reference data by JSON path** — always use descriptive, navigable paths (e.g., `testData.user.profile.Recruitment.RecordInput[0].Email`) so scripts are self-documenting.
6. **Environment-specific data** — base URLs, credentials, and environment flags must come from environment variables or a config file, never from TestData.json or inline code.

---

## Rule 3 — Project Folder Structure

All generated files must follow this structure. Create folders if they do not exist.

```
c:\PlayWrightClaude\
├── pages/                        ← Page Object Model classes
│   └── [FeatureName]Page.js      ← one file per screen/feature area
├── fixtures/                     ← Reusable test fixtures
│   └── fixtures.js               ← single file exporting all fixtures
├── utils/                        ← Helper utilities
│   ├── testDataLoader.js         ← reads and exposes TestData.json
│   └── helpers.js                ← common helper functions (date format, waits, etc.)
├── tests/                        ← Spec files
│   └── [featureName].spec.js     ← one spec file per feature/module
├── TestData/
│   └── TestData.json             ← single source of truth for all test data
└── playwright.config.js
```

**Placement Rules:**
- Page Object classes → `pages/`
- Fixture definitions → `fixtures/fixtures.js`
- Utility/helper functions → `utils/`
- Test specifications → `tests/`
- Test data → `TestData/TestData.json` only

---

## Rule 4 — Page Object Design Standards

Every Page Object class must follow these rules:

```javascript
// pages/ExamplePage.js
export class ExamplePage {
  constructor(page) {
    this.page = page;

    // Locators defined as class properties — never inline in methods
    this.someButton    = page.getByRole('button', { name: 'Submit' });
    this.someField     = page.getByLabel('First Name');
    this.errorMessage  = page.locator('.error-message');
  }

  // Methods represent complete USER ACTIONS, not individual clicks
  async fillForm(data) {
    await this.someField.fill(data.firstName);
  }

  async submit() {
    await this.someButton.click();
    return this; // enable chaining where applicable
  }
}
```

**Rules:**
- One class per screen or logical component
- Constructor receives the Playwright `page` object only
- All locators are class-level properties (never inline in methods)
- Methods represent meaningful user actions, not individual UI interactions
- **No assertions inside page objects** — assertions belong in spec files only
- Return `this` from action methods where chaining makes sense
- If a screen is shared across features, the page object is shared — do not duplicate it

---

## Rule 5 — Reusability Check Before Writing Any New Code

Before creating any new file or function:

1. Check `pages/` — does a page object already exist for this screen? If yes, add methods to the existing class rather than creating a new one. Ask before modifying an existing method.
2. Check `fixtures/fixtures.js` — does a fixture already handle this setup? If yes, import and use it.
3. Check `utils/` — does a utility function already exist for this operation? If yes, import and call it.

**Rule:** Three or more spec files using the same sequence of actions is a signal that a reusable page method, fixture, or utility function is needed. Extract it immediately rather than duplicating.

---

## Rule 6 — Test Data Loader Utility

The `utils/testDataLoader.js` file is the single entry point for all test data. It must be created if it does not exist:

```javascript
// utils/testDataLoader.js
import testData from '../TestData/TestData.json' assert { type: 'json' };

export function getTestData() {
  return testData;
}

export function getRecruitmentInputData(index = 0) {
  return testData.user.profile.Recruitment.RecordInput[index];
}

export function getRecruitmentOutputData(index = 0) {
  return testData.user.profile.Recruitment.RecordOutput[index];
}

// Add new named accessor functions as new data sections are added to TestData.json
```

**Rules:**
- Add a named accessor function for every logical data group accessed by tests
- Never access `TestData.json` directly from spec files — always go through this loader
- When new test data is added to `TestData.json`, add a corresponding accessor here

---

## Rule 7 — Fixture Design Standards

All fixtures are defined in `fixtures/fixtures.js` and extend Playwright's base `test`:

```javascript
// fixtures/fixtures.js
import { test as base } from '@playwright/test';
import { ExamplePage }  from '../pages/ExamplePage.js';

export const test = base.extend({
  examplePage: async ({ page }, use) => {
    const examplePage = new ExamplePage(page);
    await use(examplePage);
    // teardown if needed
  },
});

export { expect } from '@playwright/test';
```

**Rules:**
- All spec files import `test` and `expect` from `fixtures/fixtures.js`, not from `@playwright/test` directly
- Fixtures handle: page object instantiation, authentication state, data setup
- Fixtures must clean up after themselves (teardown logic after `await use(...)`)
- Keep fixtures composable — a fixture can depend on another fixture

---

## Rule 8 — Spec File Structure Standards

Every spec file must follow this structure:

```javascript
// tests/featureName.spec.js
import { test, expect } from '../fixtures/fixtures.js';
import { getRecruitmentInputData } from '../utils/testDataLoader.js';

test.describe('Feature Name', () => {

  test.beforeEach(async ({ page }) => {
    // common setup (navigation, login, etc.)
  });

  test('[IDC_TC_001] - Test Case Title From Functional Test Cases', async ({ examplePage }) => {
    const data = getRecruitmentInputData(0);

    // Act
    await examplePage.fillForm(data);
    await examplePage.submit();

    // Assert — must match the Expected Result from the functional test case
    await expect(examplePage.successMessage).toBeVisible();
    await expect(examplePage.successMessage).toHaveText('Application submitted successfully');
  });

});
```

**Rules:**
- One spec file per feature/module
- Each `test()` block maps to exactly one functional test case (IDC_TC_*)
- Test name format: `[IDC_TC_XXX] - [Exact Test Case Title]`
- Use `test.describe` to group related tests
- Use `test.beforeEach` / `test.afterEach` for setup/teardown shared across tests in the file
- All test data comes via `testDataLoader.js` — no inline values
- All page interactions go through page object methods — no raw `page.click()` in spec files
- Assertions use specific Playwright matchers (`toHaveText`, `toBeVisible`, `toHaveValue`, `toContainText`, etc.)

---

## Rule 9 — Assertion and Test Isolation Standards

**9.1 — Use Hard Assertions for Every Assertion**
- Always use Playwright's `expect` (hard assertion) for all checks — never use `expect.soft()` unless explicitly instructed.
- Hard assertions fail the test immediately if the condition is not met, giving a clear, unambiguous failure signal.
- Every `test()` block must contain at least one `expect` assertion that validates the Expected Result from the functional test case.

```javascript
// CORRECT — hard assertion
await expect(page.locator('.success-banner')).toBeVisible();
await expect(page.locator('.record-title')).toHaveText(data.vacancy);

// INCORRECT — do not use soft assertions by default
await expect.soft(page.locator('.success-banner')).toBeVisible();
```

**9.2 — Each Test Must Be Fully Independent**
- Every `test()` block must be self-contained — it sets up its own state, executes its own actions, and performs its own assertions.
- A failure in one `test()` block must NEVER prevent subsequent `test()` blocks from executing.
- Never chain tests where test B relies on state left by test A. Each test must start from a known, clean state (handled via `test.beforeEach` or fixtures).
- Never use shared mutable variables across tests inside a `describe` block.

```javascript
// CORRECT — each test is independent, sets up its own state
test.beforeEach(async ({ page }) => {
  await page.goto(process.env.BASE_URL);
});

test('[IDC_TC_001] - ...', async ({ recruitmentPage }) => { /* independent */ });
test('[IDC_TC_002] - ...', async ({ recruitmentPage }) => { /* independent */ });

// INCORRECT — test B depends on test A having run first
let createdRecordId;
test('[IDC_TC_001] - Create record', async ({ page }) => {
  createdRecordId = await createRecord(); // sets shared state
});
test('[IDC_TC_002] - View record', async ({ page }) => {
  await viewRecord(createdRecordId); // depends on IDC_TC_001 passing
});
```

**9.3 — Test Execution Continues After Failure**
- Because each `test()` is independent (Rule 9.2), Playwright will automatically continue executing remaining tests even when one fails.
- Do not use `test.only()` or any mechanism that limits execution to a subset of tests, except during local debugging.
- Remove any `test.only()` before committing scripts.

---

## Rule 10 — Naming Conventions

| Item | Convention | Example |
|------|-----------|---------|
| Page Object class | PascalCase + `Page` suffix | `RecruitmentPage` |
| Page Object file | PascalCase + `Page.js` | `RecruitmentPage.js` |
| Spec file | camelCase + `.spec.js` | `recruitment.spec.js` |
| Test name | `[IDC_TC_XXX] - Title` | `[IDC_TC_001] - Submit valid recruitment application` |
| Fixture name | camelCase | `recruitmentPage` |
| Utility function | camelCase | `getRecruitmentInputData` |
| Locator property | camelCase, descriptive | `submitButton`, `firstNameField`, `errorMessage` |

---

## Rule 11 — Script Generation Completion Report

After generating all scripts, always produce this completion report:

**Files Created:**
- List every new file created with its full path

**Files Modified:**
- List every existing file modified with the change summary

**Functional Test Cases Automated:**
- List IDC_TC_* IDs now covered by the new scripts

**TestData.json Keys Used:**
- List every JSON path accessed in the new scripts

**TestData.json Keys Added (if any):**
- List any new keys added to TestData.json and their values

**Missing Test Data (if any):**
- List any fields that could not be resolved and are still pending user input

**How to Run:**
```bash
npx playwright test tests/[featureName].spec.js               # Run specific feature
npx playwright test tests/[featureName].spec.js --headed      # Run with browser visible
npx playwright test --grep "IDC_TC_001"                       # Run single test case
```

---

## Rule 12 — Dynamic XPath Locator Strategy

XPath strings are split into two constant halves. The field label or button/link text is
concatenated between them at construction time. A shared utility (`utils/xpathHelpers.js`)
exposes four builder functions — one per element type — so page objects never contain raw
XPath strings.

### XPath Template Reference

| Element | Part 1 | Part 2 | Final XPath Example |
|---------|--------|--------|----------------------|
| Textbox | `//*[normalize-space(.)='` | `']/following-sibling::*[1]//input` | `//*[normalize-space(.)='Employee Name']/following-sibling::*[1]//input` |
| Dropdown | `//*[normalize-space(.)='` | `']/following-sibling::*[1]//i` | `//*[normalize-space(.)='User Role']/following-sibling::*[1]//i` |
| Button | `//button[normalize-space(.)='` | `']` | `//button[normalize-space(.)='Save']` |
| Link | `//a[normalize-space(.)='` | `']` | `//a[normalize-space(.)='Add']` |

### Usage in Page Objects

```javascript
import { xPath } from '../utils/xpathHelpers.js';

export class AddEmployeePage {
  constructor(page) {
    this.firstNameInput  = page.locator(xPath.textbox('First Name'));
    this.lastNameInput   = page.locator(xPath.textbox('Last Name'));
    this.employeeIdInput = page.locator(xPath.textbox('Employee Id'));
    this.saveButton      = page.locator(xPath.button('Save'));
  }
}

export class EmployeeListPage {
  constructor(page) {
    this.employeeNameInput = page.locator(xPath.textbox('Employee Name'));
    this.searchButton      = page.locator(xPath.button('Search'));
    this.resetButton       = page.locator(xPath.button('Reset'));
  }
}
```

### Rules

1. **All XPath templates live in `utils/xpathHelpers.js`** — never write raw XPath strings inline in a page object or spec file.
2. **Import `xPath`** from `xpathHelpers.js` in every page object that uses dynamic locators.
3. **`xPath.textbox(label)`** — for standard text input fields, identified by visible label text.
4. **`xPath.dropdown(label)`** — for OXD custom select components, targets the `<i>` trigger icon inside the dropdown wrapper.
5. **`xPath.button(name)`** — for buttons matched by their visible text content.
6. **`xPath.link(name)`** — for anchor / navigation links matched by visible text.
7. **Verify uniqueness before committing** — open DevTools (F12 → Elements → Ctrl+F), paste the XPath, confirm exactly 1 match.
8. **Fall back to `getByRole()`** when the application language may change — XPath label text is locale-dependent. Use `getByRole('textbox').nth(N)` when the OrangeHRM locale is not guaranteed to be English.
9. **Fall back to CSS class selectors** for structural OXD-framework elements (`.oxd-table-row`, `.oxd-autocomplete-option`) that carry no meaningful label text.

### Locator Strategy Priority

```
1. Dynamic XPath via xpathHelpers.js   ← preferred for labeled form fields & named buttons/links
2. getByRole()                         ← for ARIA-semantic elements; required when locale may vary
3. CSS attribute / class (.oxd-*)      ← for structural or framework-specific elements
4. Positional nth()                    ← last resort; avoid unless element has no stable identifier
```

---

## Rule 13 — Extending XPath Templates for Non-Standard Elements

When a standard XPath template from `xpathHelpers.js` fails to locate an element (no match,
wrong match, or strict-mode error), do NOT hardcode a one-off XPath in the page object.
Instead, follow this process to create a new reusable template and add it to `xpathHelpers.js`.

### Step-by-Step Process

**Step 1 — Identify why the existing template fails**
Open the browser DevTools (F12) on the page where the element lives. In the Elements panel,
press Ctrl+F and paste the failing XPath. If it returns 0 matches or the wrong element,
inspect the DOM around the target element to understand its structure.

**Step 2 — Inspect the element in the browser**
Right-click the target element → Inspect. Look for:
- The visible label or text nearest to the element (the anchor for Part 1)
- The DOM relationship between the label and the input/button/icon (sibling, parent, child)
- Any wrapper elements between the label and the target that the XPath must traverse

**Step 3 — Build a new two-part XPath following the same pattern**
Construct Part 1 and Part 2 so the field label or element text is concatenated between them:

```
Part1 + '<label or name>' + Part2  →  complete XPath
```

Common patterns to try when the standard template does not apply:

| Scenario | New Part 1 | New Part 2 | Example Result |
|----------|-----------|-----------|----------------|
| Label is a `<label>` element (not a `<div>`) | `//label[normalize-space(.)='` | `']/following-sibling::input` | `//label[normalize-space(.)='Username']/following-sibling::input` |
| Input is inside a `<div>` 2 levels below the label | `//label[normalize-space(.)='` | `']/../..//input` | `//label[normalize-space(.)='Email']/../..//input` |
| Checkbox adjacent to its label | `//*[normalize-space(.)='` | `']/preceding-sibling::input[@type='checkbox']` | `//*[normalize-space(.)='Accept Terms']/preceding-sibling::input[@type='checkbox']` |
| Textarea instead of input | `//*[normalize-space(.)='` | `']/following-sibling::*[1]//textarea` | `//*[normalize-space(.)='Notes']/following-sibling::*[1]//textarea` |
| Radio button group | `//*[normalize-space(.)='` | `']/following-sibling::*[1]//input[@type='radio']` | `//*[normalize-space(.)='Gender']/following-sibling::*[1]//input[@type='radio']` |

**Step 4 — Verify the new XPath in the browser before writing any code**
In DevTools (F12 → Elements → Ctrl+F), paste the fully constructed XPath string.
- It must return **exactly 1 match** — highlighted in the Elements panel
- If it returns 0 matches → adjust the axis (following-sibling, ancestor, parent) or level count
- If it returns more than 1 match → add a more specific predicate or index (`[1]`, `[@type='text']`)

Do NOT proceed to write any code until the browser confirms exactly 1 match.

**Step 5 — Add the new builder function to `utils/xpathHelpers.js`**
Follow the same naming and documentation pattern as the existing functions:

```javascript
// utils/xpathHelpers.js

export const xPath = {
  // ... existing functions ...

  // Textarea field located by its visible label
  // //*[normalize-space(.)='<label>']/following-sibling::*[1]//textarea
  textarea: (label) =>
    `//*[normalize-space(.)='${label}']/following-sibling::*[1]//textarea`,

  // Checkbox located by its adjacent label text
  // //*[normalize-space(.)='<label>']/preceding-sibling::input[@type='checkbox']
  checkbox: (label) =>
    `//*[normalize-space(.)='${label}']/preceding-sibling::input[@type='checkbox']`,
};
```

**Step 6 — Use the new function in the page object**
Import `xPath` as usual and call the new function:

```javascript
this.notesField    = page.locator(xPath.textarea('Notes'));
this.acceptTerms   = page.locator(xPath.checkbox('I accept'));
```

### Rules

1. **Never hardcode a one-off XPath in a page object** — if a new pattern is needed, it must become a named function in `xpathHelpers.js` so it can be reused by other page objects.
2. **Always verify in the browser first** — paste the fully built XPath into DevTools Ctrl+F before writing any code. Code written without browser verification will not be reviewed.
3. **Exactly 1 match required** — an XPath that matches 0 or 2+ elements is not acceptable. Refine the predicate until it returns exactly 1.
4. **Follow the two-part naming convention** — document the XPath as Part 1 + label + Part 2 in the JSDoc comment above the new function.
5. **Name the function after the element type** — `textarea`, `checkbox`, `radioButton`, `fileInput`, etc. Keep names consistent with existing functions (`textbox`, `dropdown`, `button`, `link`).
6. **Update the XPath Template Reference table in Rule 12** — add a row for every new template added to `xpathHelpers.js` so the reference stays complete.

---

## Full Workflow Summary

```
Functional test cases + Requirements + TestData.json provided
    ↓
Rule 0: Gate — read all inputs before writing any code
    ↓
Rule 1: Pre-script analysis — map test cases, check data, assess reuse, list files
    ↓
Rule 2: Verify all test data exists in TestData.json — ask if any is missing
    ↓
Update TestData.json with any missing data (user provides values)
    ↓
Rule 3: Confirm correct folder placement for all new files
    ↓
Rule 4: Create/update Page Objects (one class per screen, no assertions inside)
    ↓
Rule 12: Write locators using dynamic XPath from xpathHelpers.js — xPath.textbox(label), xPath.button(name), xPath.dropdown(label), xPath.link(name); fall back to getByRole() or CSS only when needed
    ↓
Rule 13: If a standard XPath template fails — inspect element in browser, build new two-part template, verify exactly 1 match in DevTools Ctrl+F, then add new function to xpathHelpers.js before using in page object
    ↓
Rule 5: Reuse existing pages/fixtures/utils — only create new code if nothing suitable exists
    ↓
Rule 6: Create/update testDataLoader.js with named accessors for new data
    ↓
Rule 7: Create/update fixtures.js with new page object fixtures
    ↓
Rule 8: Create spec files — one per feature, one test() per IDC_TC_*, data from loader
    ↓
Rule 9: Hard assertions in every test, each test fully independent — failure does not block next
    ↓
Rule 11: Produce completion report — files, test IDs covered, data used, run commands
```
