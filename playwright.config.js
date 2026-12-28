import { defineConfig, devices } from '@playwright/test';

if (!process.env.PREVIEW_URL) throw new Error('Set PREVIEW_URL to the preview address');

export default defineConfig({
  testDir: './tests',
  use: { baseURL: process.env.PREVIEW_URL },
  projects: [
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } }
  ]
});
