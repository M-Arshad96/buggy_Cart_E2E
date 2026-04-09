const { expect } = require("playwright/test");

exports.LoginPage = class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = page.getByRole("textbox", { name: "Login" });
    this.password = page.locator('input[name="password"]');
    this.loginBtn = page.getByRole("button", { name: "Login" });
    this.invalidMsg = page.locator(
      "//*[contains(text(),'Invalid username/password')]"
    );

    this.logout = page.locator("//a[normalize-space()='Logout']");
  }
  async login(user, pass) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginBtn.click();
  }

  async retriveInvalidMsg() {
    await expect(this.invalidMsg).toHaveText("Invalid username/password");
    return console.log("Invalid username/password");
  }

  async logoutButton() {
    await this.logout.click();
  }
};
