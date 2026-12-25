import { defineConfig, devices } from '@playwright/test';

const PORT = 4329;
const BASE_URL = `http://localhost:${PORT}/`;
const isCi = Boolean(process.env['CI']);

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: isCi,
  retries: isCi ? 2 : 0,
  ...(isCi ? { workers: 1 } : {}),
  reporter: isCi ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: BASE_URL,
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: `pnpm run build && pnpm exec astro preview --port ${PORT}`,
    url: BASE_URL,
    env: { ASTRO_PREVIEW_BACKGROUND: '0' },
  },
});
