import { test, expect } from "@playwright/test";
import Login from "../pages/login";

test("test", async ({ page }) => {
  const LoginPage = new Login(page);
  await LoginPage.gotoLoginPage();
  await LoginPage.login("tomsmith", "SuperSecretPassword!");
});
