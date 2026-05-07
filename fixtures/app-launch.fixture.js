import { test as base, _electron as electron } from "@playwright/test";
import { OnboardingPage } from "../pages/onboarding.pages.js";
import { LoginPage } from "../pages/login.pages.js";
import fs from "fs";
import path from "path";

const AUTH_FILE = path.resolve(".auth/state.json");

export async function saveAuthState(window) {
  const token = await window.evaluate(() => localStorage.getItem("accessToken"));
  if (!token) return;
  fs.mkdirSync(path.dirname(AUTH_FILE), { recursive: true });
  fs.writeFileSync(AUTH_FILE, JSON.stringify({ accessToken: token }), "utf-8");
}

async function restoreAuthState(window) {
  try {
    const data = JSON.parse(fs.readFileSync(AUTH_FILE, "utf-8"));
    if (!data.accessToken) return false;
    await window.evaluate((token) => {
      localStorage.setItem("accessToken", token);
    }, data.accessToken);
    return true;
  } catch {
    return false;
  }
}

async function performLogin(window) {
  await window.waitForTimeout(500);

  let isLoggedIn = await window.evaluate(() =>
    !!localStorage.getItem("accessToken")
  );

  if (!isLoggedIn) {
    const restored = await restoreAuthState(window);
    if (restored) {
      await window.reload();
      await window.waitForLoadState("domcontentloaded");
      await window.waitForTimeout(500);
      isLoggedIn = await window.evaluate(() =>
        !!localStorage.getItem("accessToken")
      );
    }
  }

  const loginPage = new LoginPage(window);

  if (!isLoggedIn) {
    const onboardingPage = new OnboardingPage(window);

    await onboardingPage.click_get_started_btn();

    await loginPage.fill_phone_no("1111111111");
    await loginPage.click_check_box();
    await loginPage.click_continue_btn();

    await loginPage.otp_inputs.first().waitFor({ state: "visible" });
    await loginPage.enter_otp();

    await loginPage.choose_profile();
    await loginPage.click_skip_btn();

    await saveAuthState(window);
  } else {
    // Already authenticated — profile screen appears on cold relaunch, wait for it
    const onProfileScreen = await window
      .getByText("Who's learning today?")
      .isVisible({ timeout: 3000 })
      .catch(() => false);

    if (onProfileScreen) {
      await loginPage.choose_profile();
      await loginPage.click_skip_btn();
    }
  }

  await window.getByText("Chat").waitFor({ timeout: 20000 });
}

export const test = base.extend({
  electronApp: async ({}, use) => {
    const app = await electron.launch({
      executablePath:
        "C:/Users/Vidit Vats/AppData/Local/Programs/Swiftee/Swiftee.exe",
    });

    const window = await app.firstWindow();
    await window.waitForLoadState("domcontentloaded");

    await performLogin(window);

    await use({ app, window });

    await app.close().catch(() => {});
  },
});

export { expect } from "@playwright/test";
