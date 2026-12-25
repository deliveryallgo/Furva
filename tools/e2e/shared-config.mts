import { defineConfig, devices } from '@playwright/test';
import { nxE2EPreset } from '@nx/playwright/preset';
import { getReadyUrl, workspaceRoot } from '@nx/devkit';

type WebAppName = 'web-admin' | 'web-customer' | 'web-merchant' | 'web-rider';

const APP_PORTS: Record<WebAppName, number> = {
  'web-admin': 3100,
  'web-customer': 3101,
  'web-merchant': 3102,
  'web-rider': 3103,
};

export function createE2EConfig(projectRoot: string, appName: WebAppName) {
  const isCI = Boolean(process.env['CI']);
  const port = APP_PORTS[appName];
  const host = isCI ? 'localhost' : '127.0.0.1';
  const webServerAddress = getReadyUrl(`http://${host}:${port}`);
  const target = isCI ? 'start' : 'dev';

  return defineConfig({
    ...nxE2EPreset(projectRoot, { testDir: './src' }),
    use: {
      baseURL: process.env['BASE_URL'] || webServerAddress,
      trace: 'on-first-retry',
    },
    webServer: {
      command: `pnpm exec nx run ${appName}:${target}`,
      url: webServerAddress,
      reuseExistingServer: true,
      cwd: workspaceRoot,
      env: { PORT: String(port) },
    },
    projects: isCI
      ? [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }]
      : [
          { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
          { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
          { name: 'webkit', use: { ...devices['Desktop Safari'] } },
        ],
  });
}
