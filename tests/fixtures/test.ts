import { test as base } from '@playwright/test';

import { AuthModalPage } from '../pages/auth-modal-page.js';
import { LandingPage } from '../pages/landing-page.js';
import { liveAuthEnv } from '../utils/env.js';
import { suppressThirdPartyNoise } from '../utils/network.js';

type AppFixtures = {
  landingPage: LandingPage;
  authModal: AuthModalPage;
};

type AppOptions = {
  liveAuthEnv: typeof liveAuthEnv;
};

export const test = base.extend<AppFixtures, AppOptions>({
  liveAuthEnv: [liveAuthEnv, { option: true }],
  page: async ({ page }, use) => {
    await suppressThirdPartyNoise(page);
    await use(page);
  },
  landingPage: async ({ page }, use) => {
    await use(new LandingPage(page));
  },
  authModal: async ({ page }, use) => {
    await use(new AuthModalPage(page));
  },
});

export { expect } from '@playwright/test';
