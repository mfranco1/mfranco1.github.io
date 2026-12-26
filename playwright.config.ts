import { defineConfig, devices } from "@playwright/test";

const port = 4329;

export default defineConfig({
  testDir: "tests/site",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  use: { ...devices["Desktop Chrome"], baseURL: `http://localhost:${port}` },
  webServer: {
    // Without --ignore-lock, Astro detaches the server when a coding agent runs it.
    command: `npm run preview -- --port ${port} --ignore-lock`,
    port,
  },
});
