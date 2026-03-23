import { expect, test } from '../fixtures/test.js';
import { expectNoHorizontalOverflow } from '../utils/network.js';

test.describe('Responsive auth behavior', () => {
  test('landing page and auth modal remain usable across viewports @responsive @smoke', async ({
    page,
    landingPage,
    authModal,
  }) => {
    await landingPage.goto();

    await expectNoHorizontalOverflow(page);
    await expect(landingPage.getStartedButton).toBeVisible();

    await landingPage.openAuthModal();
    await authModal.expectSignInMode();
    await expect(authModal.signInButton).toBeInViewport();

    await authModal.switchToSignUp();
    await expect(authModal.createAccountButton).toBeInViewport();
  });

  test('auth controls stay reachable after viewport-driven reflow @responsive', async ({
    page,
    landingPage,
    authModal,
  }) => {
    await landingPage.goto();
    await landingPage.openAuthModal();

    await authModal.expectSignInMode();
    await authModal.emailInput.scrollIntoViewIfNeeded();
    await authModal.passwordInput.scrollIntoViewIfNeeded();
    await expect(authModal.signInButton).toBeVisible();

    await expectNoHorizontalOverflow(page);
  });
});
