import { test, expect } from "../fixtures/app-launch.fixture.js";
import { HomeScreen } from "../pages/homescreen.pages.js";

test("home screen renders all elements after login", async ({ electronApp }) => {
  const { window } = electronApp;
  const homeScreen = new HomeScreen(window);

  await homeScreen.verify_page_loaded();
  await homeScreen.verifyElementsClickable();

  await homeScreen.click_hamburger_menu();
  await homeScreen.verify_hamburger_menu_opened();
  await homeScreen.close_hamburger_menu();

  await homeScreen.click_qr_scanner()
  await homeScreen.verify_qr_button_opened()
  await homeScreen.close_qr_scanner()

  // await homeScreen.click_activity_store();
  // await homeScreen.click_qr_scanner();
});
