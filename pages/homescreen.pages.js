import { expect } from "@playwright/test";

export class HomeScreen {
  constructor(window) {
    this.window = window;
    this.swiftee_title = window
      .getByRole("paragraph")
      .filter({ hasText: "Swiftee" });
    this.hamburger_menu_btn = window.getByAltText("menu-icon");
    this.qr_scanner_btn = window.getByAltText("QR Scanner");
    this.activity_store_btn = window.getByRole("button", {
      name: "Activity Store",
    });
    this.subtitle = window.getByText("Select a mode to get started!");
    this.chat_btn = window.getByRole("button", { name: "Chat" });
    this.voice_call_btn = window.getByRole("button", { name: "Voice Call" });
    this.video_call_btn = window.getByRole("button", { name: "Video Call" });
    this.share_screen_btn = window.getByRole("button", {
      name: "Share Screen",
    });
    this.hamburger_close_btn = window.getByAltText("Close");
    this.qr_scanner_open_title = window.getByText(
      "Position QR code within the frame",
    );
    this.qr_scanner_close_btn = window.getByRole("button", {
      name: "Close scanner",
    });
    this.new_chat_item = window.getByText("New Chat");
    this.dashboard_item = window.getByRole("button", {
      name: "Dashboard",
    }); // this.chat_input = window.getByPlaceholder("Ask me anything...");
    // this.send_btn = window.getByRole("button", { name: "Send" });
    // this.response = window.locator(".p-5.break-words");
  }

  async verify_page_loaded() {
    await expect(this.swiftee_title).toBeVisible();
    await expect(this.activity_store_btn).toBeVisible();
    await expect(this.subtitle).toBeVisible();
    await expect(this.chat_btn).toBeVisible();
    await expect(this.voice_call_btn).toBeVisible();
    await expect(this.video_call_btn).toBeVisible();
    await expect(this.share_screen_btn).toBeVisible();
  }

  async verifyElementsClickable() {
    await expect(this.hamburger_menu_btn).toBeVisible();
    await expect(this.hamburger_menu_btn).toBeEnabled();

    await expect(this.qr_scanner_btn).toBeVisible();
    await expect(this.qr_scanner_btn).toBeEnabled();

    await expect(this.activity_store_btn).toBeVisible();
    await expect(this.activity_store_btn).toBeEnabled();

    await expect(this.chat_btn).toBeVisible();
    await expect(this.chat_btn).toBeEnabled();

    await expect(this.video_call_btn).toBeVisible();
    await expect(this.video_call_btn).toBeEnabled();

    await expect(this.voice_call_btn).toBeVisible();
    await expect(this.voice_call_btn).toBeEnabled();

    await expect(this.share_screen_btn).toBeVisible();
    await expect(this.share_screen_btn).toBeEnabled();
  }

  async verify_hamburger_menu_opened() {
    await expect(this.new_chat_item).toBeVisible();
    await expect(this.dashboard_item).toBeVisible();
  }

  async close_hamburger_menu() {
    await this.hamburger_close_btn.click();
    await this.activity_store_btn.waitFor({ state: "visible" });
  }

  async click_hamburger_menu() {
    await this.hamburger_menu_btn.waitFor({ state: "visible" });
    await this.hamburger_menu_btn.click();
  }

  async verify_qr_button_opened() {
    await expect(this.qr_scanner_open_title).toBeVisible();
  }

  async close_qr_scanner() {
    await this.qr_scanner_close_btn.click();
  }

  async click_qr_scanner() {
    await this.qr_scanner_btn.waitFor({ state: "visible" });
    await this.qr_scanner_btn.click();
  }

  async click_activity_store() {
    await this.activity_store_btn.waitFor({ state: "visible" });
    await this.activity_store_btn.click();
  }

  async click_chat_btn() {
    await this.chat_btn.waitFor({ state: "visible" });
    await this.chat_btn.click();
  }

  async click_voice_btn() {
    await this.voice_call_btn.waitFor({ state: "visible" });
    await this.voice_call_btn.click();
  }

  async click_video_btn() {
    await this.video_call_btn.waitFor({ state: "visible" });
    await this.video_call_btn.click();
  }

  async click_share_btn() {
    await this.share_screen_btn.waitFor({ state: "visible" });
    await this.share_screen_btn.click();
  }

  // async send_message(message) {
  //   await this.chat_input.waitFor({ state: "visible" });
  //   await this.chat_input.fill(message);
  //   await this.send_btn.click();
  // }

  // async get_last_response() {
  //   return this.response.last();
  // }
}
