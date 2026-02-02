import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: 'https://www.saucedemo.com',
    viewportWidth: 1280,
    viewportHeight: 800,
    defaultCommandTimeout: 8_000,   // ожидание элемент/действие до 8 сек
    video: false,
    screenshotOnRunFailure: true
  }
});


