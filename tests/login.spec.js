import { test, expect } from "@playwright/test";
const { LoginPage } = require("../pages/LoginPage");
const loginData = require("../test-data/users.json");

test("Login - positive flow", async ({ page }) => {
  const login = new LoginPage(page);

  await page.goto("/");

  await login.login(loginData.validUser.username, loginData.validUser.password);
});

test("Login - Negative  flow", async ({ page }) => {
  const login = new LoginPage(page);

  await page.goto("/");

  await login.login(
    loginData.invalidUser.username,
    loginData.invalidUser.password
  );

  await login.retriveInvalidMsg();
});
