import type { Page } from '@playwright/test';

const noisyThirdPartyPatterns = [
  /https?:\/\/(?:www\.)?instagram\.com\//i,
  /https?:\/\/graph\.instagram\.com\//i,
  /https?:\/\/static\.cdninstagram\.com\//i,
  /https?:\/\/scontent\.cdninstagram\.com\//i,
  /https?:\/\/platform-lookaside\.fbsbx\.com\//i,
  /https?:\/\/connect\.facebook\.net\//i,
];

export async function suppressThirdPartyNoise(page: Page): Promise<void> {
  await page.route(
    (url) => noisyThirdPartyPatterns.some((pattern) => pattern.test(url.toString())),
    async (route) => route.abort(),
  );
}

export async function expectNoHorizontalOverflow(page: Page): Promise<void> {
  const dimensions = await page.evaluate(() => ({
    viewportWidth: window.innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }));

  if (dimensions.scrollWidth > dimensions.viewportWidth + 1) {
    throw new Error(
      `Horizontal overflow detected: scrollWidth=${dimensions.scrollWidth}, viewportWidth=${dimensions.viewportWidth}`,
    );
  }
}
