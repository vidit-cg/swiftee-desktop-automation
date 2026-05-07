import { expect } from "@playwright/test";

export class OnboardingPage {
  constructor(window) {
    this.window = window;
    this.get_started_btn = window.getByRole("button", {
      name: "Get Started",
    });
  }

  async click_get_started_btn() {
    try {
      await this.get_started_btn.waitFor({ state: "visible", timeout: 3000 });
      await this.get_started_btn.click();
    } catch {
      // App already past onboarding screen, continue
    }
  }

  async verify_page_loaded() {
    await this.window.waitForLoadState("domcontentloaded");
  }
}
