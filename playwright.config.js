import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  timeout: 500000,
  retries: 1,
  use: {
    headless: true,
    screenshot: "only-on-failure",
    video: "on",
    baseURL: "https://buggy.justtestit.org/",
  },
  projects: [
    { name: "Chromium", use: { browserName: "chromium" } },
    { name: "Firefox", use: { browserName: "firefox" } },
  ],
  reporter: [["html"], ["list"]],
});
