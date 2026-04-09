const { expect } = require("@playwright/test");

exports.RegisterPage = class RegisterPage {
  constructor(page) {
    this.page = page;

    this.registerButtonLink = page.locator('a[href="/register"]');
    this.userNameInput = page.locator('input[name="username"]');
    this.firstNameInput = page.locator('input[name="firstName"]');
    this.lastNameInput = page.locator('input[name="lastName"]');
    this.passwordInput = page.locator(" (//input[@id='password'])[1]");
    this.confirmPasswordInput = page.locator(
      "(//input[@id='confirmPassword'])[1]"
    );
    this.registerButton = page.getByRole("button", { name: "Register" });
    this.successMessage = page.locator(
      "//div[@class='result alert alert-success']"
    );
  }

  async clickOnRegisterButtonLink() {
    await this.registerButtonLink.click();
    console.log("Register button clicked");
  }

  async enterUserName(param) {
    await this.userNameInput.fill(param);
    console.log("User name entered");
  }

  async enterFirstName(param) {
    await this.firstNameInput.fill(param);
    console.log("First name entered");
  }

  async enterLastName(param) {
    await this.lastNameInput.fill(param);
    console.log("Last name entered");
  }

  async enterPassword(param) {
    await this.passwordInput.fill(param);
    console.log("Password entered");
  }

  async enterConfirmPassword(param) {
    await this.confirmPasswordInput.fill(param);
    console.log("Confirm password entered");
  }

  async clickOnRegisterButton() {
    await this.registerButton.click();
    console.log("Register button clicked");
  }

  async verifySuccessMessage() {
    const successMessage = await this.successMessage.textContent();
    const trimmedMessage = successMessage.trim();
    console.log(trimmedMessage);
    expect(trimmedMessage).toBe("Registration is successful");
  }
};
