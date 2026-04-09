const { test, expect } = require("@playwright/test");
const { RegisterPage } = require("../pages/RegisterPage");

test("Register", async ({ page }) => {
  await page.goto("/");
  const registerPage = new RegisterPage(page);
  await registerPage.clickOnRegisterButtonLink();

  const generatorRandomNumber = Math.floor(Math.random() * 1000);

  await registerPage.enterUserName("Test" + generatorRandomNumber);
  await registerPage.enterFirstName("Test");
  await registerPage.enterLastName("Demo");
  await registerPage.enterPassword("Test@123456");
  await registerPage.enterConfirmPassword("Test@123456");
  await registerPage.clickOnRegisterButton();
  await registerPage.verifySuccessMessage();
});
