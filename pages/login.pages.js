import { expect } from "@playwright/test";

export class LoginPage {
  constructor(window) {
    this.window = window;
    this.phone_no = window.getByPlaceholder("Phone Number");
    this.checkbox = window.locator(
      'span[aria-hidden="true"].bg-primary-purple-4',
    );
    this.continue_btn = window.getByRole("button", {
      name: "Continue",
    });
    this.otp_inputs = window.locator(
      'input[maxlength="1"][inputmode="numeric"]',
    );
    this.skip_btn = window.getByText(/skip/i);
    this.profile = window.getByText("soult");
  }

  async fill_phone_no(phone_no) {
    await this.phone_no.waitFor({ state: "visible" });
    await this.phone_no.fill(phone_no);
  }

  async click_check_box() {
    await this.checkbox.waitFor({ state: "visible", timeout: 10000 });
    await this.checkbox.click();
  }

  async click_continue_btn() {
    await this.continue_btn.waitFor({ state: "visible", timeout: 10000 });
    await this.continue_btn.click();
  }

  async verify_page_loaded() {
    await expect(this.phone_no).toBeVisible();
    await expect(this.checkbox).toBeVisible();
    await expect(this.continue_btn).toBeVisible();
  }

  async verify_otp_page_loaded() {
    await expect(this.otp_inputs.first()).toBeVisible({ timeout: 10000 });
    await expect(this.otp_inputs).toHaveCount(4);
  }

  async enter_otp() {
    const otp = "1234";

    await expect(this.otp_inputs).toHaveCount(4);

    await this.otp_inputs.first().waitFor({ state: "visible" });

    for (let i = 0; i < otp.length; i++) {
      await this.otp_inputs.nth(i).fill(otp[i]);
    }
  }

  async choose_profile() {
    await this.profile.waitFor({ state: "visible", timeout: 10000 });
    await this.profile.click();
  }

  async click_skip_btn() {
    try {
      await this.skip_btn.waitFor({ state: "visible", timeout: 3000 });
      await this.skip_btn.click();
    } catch {
      // Skip button not present in this flow, continue
    }
  }
}
