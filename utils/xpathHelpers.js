/**
 * utils/xpathHelpers.js
 *
 * Dynamic XPath builder for OrangeHRM / OXD-UI form elements.
 *
 * XPaths are divided into two constant parts (Part 1 and Part 2).
 * The field label or button/link text is concatenated between them at
 * construction time, producing a single reusable template per element type.
 *
 * Usage in page objects:
 *   import { xPath } from '../utils/xpathHelpers.js';
 *
 *   this.firstNameInput  = page.locator(xPath.textbox('First Name'));
 *   this.saveButton      = page.locator(xPath.button('Save'));
 *   this.userRoleSelect  = page.locator(xPath.dropdown('User Role'));
 *   this.addLink         = page.locator(xPath.link('Add'));
 */

// ─── Part constants (for reference / documentation) ──────────────────────────
//
// xPathTextbox1  = "//*[normalize-space(.)='"
// xPathTextbox2  = "']/following-sibling::*[1]//input"
//
// xPathDropdown1 = "//*[normalize-space(.)='"
// xPathDropdown2 = "']/following-sibling::*[1]//i"
//
// xPathButton1   = "//button[normalize-space(.)='"
// xPathButton2   = "']"
//
// xPathLink1     = "//a[normalize-space(.)='"
// xPathLink2     = "']"
// ─────────────────────────────────────────────────────────────────────────────

export const xPath = {
  /**
   * Textbox / text input field located by its visible label.
   * Part 1 + label + Part 2 →
   *   //*[normalize-space(.)='<label>']/following-sibling::*[1]//input
   *
   * Example: xPath.textbox('Employee Name')
   *   → //*[normalize-space(.)='Employee Name']/following-sibling::*[1]//input
   */
  textbox: (label) =>
    `//*[normalize-space(.)='${label}']/following-sibling::*[1]//input`,

  /**
   * OXD custom dropdown — targets the <i> trigger icon inside the wrapper.
   * Part 1 + label + Part 2 →
   *   //*[normalize-space(.)='<label>']/following-sibling::*[1]//i
   *
   * Example: xPath.dropdown('User Role')
   *   → //*[normalize-space(.)='User Role']/following-sibling::*[1]//i
   */
  dropdown: (label) =>
    `//*[normalize-space(.)='${label}']/following-sibling::*[1]//i`,

  /**
   * Button element matched by its visible text content.
   * Part 1 + name + Part 2 →
   *   //button[normalize-space(.)='<name>']
   *
   * Example: xPath.button('Save')  →  //button[normalize-space(.)='Save']
   * Example: xPath.button('Search')  →  //button[normalize-space(.)='Search']
   * Example: xPath.button('Reset')  →  //button[normalize-space(.)='Reset']
   */
  button: (name) =>
    `//button[normalize-space(.)='${name}']`,

  /**
   * Anchor / link element matched by its visible text content.
   * Part 1 + name + Part 2 →
   *   //a[normalize-space(.)='<name>']
   *
   * Example: xPath.link('Add')  →  //a[normalize-space(.)='Add']
   */
  link: (name) =>
    `//a[normalize-space(.)='${name}']`,

  /**
   * Input field located by its placeholder attribute (Rule 13 extension).
   *
   * Use when a field has NO individual visible label — only a placeholder —
   * so xPath.textbox(label) finds 0 matches.
   *
   * OrangeHRM Add Employee example: First Name, Middle Name, Last Name are
   * grouped under the label "Employee Full Name*". Each input is distinguished
   * only by its placeholder attribute, not by an individual label element.
   *
   * Part 1 + placeholder + Part 2 →
   *   //input[@placeholder='<placeholder>']
   *
   * Example: xPath.inputByPlaceholder('First Name')
   *   → //input[@placeholder='First Name']
   * Example: xPath.inputByPlaceholder('Last Name')
   *   → //input[@placeholder='Last Name']
   */
  inputByPlaceholder: (placeholder) =>
    `//input[@placeholder='${placeholder}']`,

  /**
   * OXD custom select — reads the currently selected option text (Rule 13 extension).
   *
   * OXD custom selects render the selected value inside a span with class
   * 'oxd-select-text--active'. This locator finds that span by anchoring
   * on the field's visible label, making it label-specific when multiple
   * OXD selects exist on the same page.
   *
   * Part 1 + label + Part 2 →
   *   //*[normalize-space(.)='<label>']/following-sibling::*[1]//*[contains(@class,'oxd-select-text--active')]
   *
   * Example: xPath.oxdSelectText('Nationality')
   *   → //*[normalize-space(.)='Nationality']/following-sibling::*[1]//*[contains(@class,'oxd-select-text--active')]
   */
  oxdSelectText: (label) =>
    `//*[normalize-space(.)='${label}']/following-sibling::*[1]//*[contains(@class,'oxd-select-text--active')]`,
};
