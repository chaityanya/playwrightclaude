import { xPath } from '../utils/xpathHelpers.js';

export class LoginPage {
  constructor(page) {
    this.page = page;

    // CSS attribute selector (Rule 12 fallback) — the login form's DOM structure differs
    // from main-app OXD forms: the 'Username' label's following-sibling contains BOTH
    // inputs, so xPath.textbox() resolves to 2 elements (strict-mode violation).
    // input[name] attributes are unique, locale-independent, and not affected by this.
    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');

    // Dynamic XPath — button matched by visible text
    this.loginButton = page.locator(xPath.button('Login'));
  }

  async navigate() {
    await this.page.goto('/web/index.php/auth/login');
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    // Wait until redirected away from the login page
    await this.page.waitForURL(/\/web\/index\.php\/(?!auth\/login)/, { timeout: 15000 });
  }
}
