import { CONFIG } from "../fixtures/config.js";

export class LoginPage {
  constructor(page) {
    this.page = page;
    this.email = page.locator('#username');
    this.password = page.locator('#password');
    this.loginBtn = page.getByRole('button', { name: /Sign in/i });
  }

  async visit() {
    await this.page.goto(CONFIG.BASE_URL);
  }

  async login(email, password) {
    await this.visit();
    await this.email.fill(email);
    await this.password.fill(password);
    await this.loginBtn.click();
  }
}
