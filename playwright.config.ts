import { defineConfig, devices } from '@playwright/test';


export default defineConfig({
testDir: 'tests',
timeout: 30_000,
expect: { timeout: 5000 },
fullyParallel: true,
forbidOnly: !!process.env.CI,
retries: process.env.CI ? 2 : 0,
workers: process.env.CI ? 2 : undefined,
reporter: [['list'], ['html', { open: 'never' }]],
use: {
actionTimeout: 0,
navigationTimeout: 30_000,
trace: 'on-first-retry',
baseURL: process.env.BASE_URL || 'https://example.com'
},
projects: [
{ name: 'Chromium', use: { ...devices['Desktop Chrome'] } },
{ name: 'Firefox', use: { ...devices['Desktop Firefox'] } },
{ name: 'WebKit', use: { ...devices['Desktop Safari'] } }
]
});