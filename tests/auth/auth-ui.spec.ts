import { expect, test } from '../fixtures/test.js';

test.describe('Auth UI', () => {
  test('landing page renders the primary auth entry point @smoke', async ({ landingPage }) => {
    await landingPage.goto();

    await expect(landingPage.subtitle).toBeVisible();
    await expect(landingPage.privacyLink).toBeVisible();
    await expect(landingPage.termsLink).toBeVisible();
  });

  test('get started opens sign-in modal and close dismisses it @smoke', async ({ landingPage, authModal }) => {
    await landingPage.goto();
    await landingPage.openAuthModal();

    await authModal.expectSignInMode();
    await expect(authModal.forgotPasswordButton).toBeVisible();

    await authModal.close();
    await expect(landingPage.getStartedButton).toBeVisible();
  });

  test('users can switch between sign-in and sign-up forms @smoke', async ({ landingPage, authModal }) => {
    await landingPage.goto();
    await landingPage.openAuthModal();

    await authModal.expectSignInMode();
    await authModal.switchToSignUp();
    await authModal.switchToSignIn();
  });

  test('modal can be reopened cleanly after being closed', async ({ landingPage, authModal }) => {
    await landingPage.goto();

    await landingPage.openAuthModal();
    await authModal.expectSignInMode();
    await authModal.close();

    await landingPage.openAuthModal();
    await authModal.expectSignInMode();
  });

  test('keyboard submission keeps sign-in flow usable', async ({ landingPage, authModal }) => {
    await landingPage.goto();
    await landingPage.openAuthModal();

    const response = await authModal.submitSignInWithKeyboard({
      email: 'qa-jebena-nonexistent@example.com',
      password: 'WrongPassword123!',
    });

    expect(response.status()).toBe(400);
    await expect(authModal.errorText('No account found with this email.')).toBeVisible();
  });
});
