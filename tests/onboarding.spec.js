import { test, expect, saveAuthState } from "../fixtures/app-launch.fixture.js";
import { OnboardingPage } from "../pages/onboarding.pages.js";
import { LoginPage } from "../pages/login.pages.js";

test("onboarding - get started button works", async ({ electronApp }) => {
  const { window } = electronApp;

  // Reset to unauthenticated state so the full onboarding flow runs
  await window.evaluate(() => localStorage.clear());
  await window.reload();
  await window.waitForLoadState("domcontentloaded");

  const onboardingPage = new OnboardingPage(window);
  const loginPage = new LoginPage(window);

  // 1. Onboarding
  await onboardingPage.verify_page_loaded();
  await onboardingPage.click_get_started_btn();

  // 2. Login
  await loginPage.verify_page_loaded();
  await loginPage.fill_phone_no("1111111111");
  await loginPage.click_check_box();
  await loginPage.click_continue_btn();

  // 3. OTP
  await loginPage.otp_inputs.first().waitFor({ state: "visible" });
  await loginPage.enter_otp();

  // 4. Profile selection
  await loginPage.choose_profile();

  // 5. Skip
  await loginPage.click_skip_btn();

  // 6. Final assertion
  await expect(window.getByText("Chat")).toBeVisible({ timeout: 20000 });

  // Save auth state so subsequent tests can restore it without re-logging in
  await saveAuthState(window);
});
