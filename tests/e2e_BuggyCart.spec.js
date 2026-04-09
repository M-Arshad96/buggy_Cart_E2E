const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../pages/LoginPage");
const { RegisterPage } = require("../pages/RegisterPage");
const { ProductPage } = require("../pages/ProductPage");
const loginData = require("../test-data/users.json");

test.describe("Product flow", () => {
  // Define variables at the describe level so they are shared across hooks and tests
  let loginPage;
  let productPage;

  // 1. Setup: Runs BEFORE the test
  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productPage = new ProductPage(page);

    await page.goto("/");
    await loginPage.login(
      loginData.validUser.username,
      loginData.validUser.password
    );
  });

  // 2. Teardown: Runs AFTER the test
  test.afterEach(async ({ page }) => {
    // Log out of the application
    await loginPage.logoutButton();

    // Close the page after the test is done
    await page.close();
  });

  // 3. The Test
  test("Add to cart", async ({ page }) => {
    await productPage.clickOnPopularMake();
    await productPage.clickOnSelectProductDiablo();
    await productPage.clickOnHomeButton();
    await productPage.clickOnPopularModelLink();
    await productPage.clickOnHomeButton();
    await productPage.clickOnOverallRatingListPage();
    await productPage.clickOnLamborghini();
    await productPage.enterCommentInBox("Hello World");
    await productPage.clickOnVoteButton();
  });
});
