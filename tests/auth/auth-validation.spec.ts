import { expect, test } from '../fixtures/test.js';

test.describe('Auth validation', () => {
  test('sign-in requires email and password before submit', async ({ landingPage, authModal }) => {
    await landingPage.goto();
    await landingPage.openAuthModal();

    await authModal.submitEmptySignIn();

    await expect.poll(() => authModal.isInputValid(authModal.emailInput)).toBe(false);
    await expect.poll(() => authModal.nativeValidationMessage(authModal.emailInput)).not.toBe('');
  });

  test('sign-up requires all mandatory fields before submit', async ({ landingPage, authModal }) => {
    await landingPage.goto();
    await landingPage.openAuthModal();
    await authModal.switchToSignUp();

    await authModal.submitEmptySignUp();

    await expect.poll(() => authModal.isInputValid(authModal.emailInput)).toBe(false);
    await expect.poll(() => authModal.nativeValidationMessage(authModal.emailInput)).not.toBe('');
  });

  test('sign-in rejects malformed email addresses with native validation', async ({ landingPage, authModal }) => {
    await landingPage.goto();
    await landingPage.openAuthModal();

    await authModal.fillSignInForm({
      email: 'invalid-email',
      password: 'Password123!',
    });

    await authModal.submitEmptySignIn();

    await expect.poll(() => authModal.isInputValid(authModal.emailInput)).toBe(false);
    await expect.poll(() => authModal.nativeValidationMessage(authModal.emailInput)).toContain('@');
  });

  test('sign-up rejects malformed email addresses with native validation', async ({ landingPage, authModal }) => {
    await landingPage.goto();
    await landingPage.openAuthModal();
    await authModal.switchToSignUp();

    await authModal.fillSignUpForm({
      email: 'invalid-email',
      password: 'Password123!',
      confirmPassword: 'Password123!',
    });

    await authModal.submitEmptySignUp();

    await expect.poll(() => authModal.isInputValid(authModal.emailInput)).toBe(false);
    await expect.poll(() => authModal.nativeValidationMessage(authModal.emailInput)).toContain('@');
  });

  test('sign-in surfaces backend feedback for a nonexistent account', async ({ landingPage, authModal }) => {
    await landingPage.goto();
    await landingPage.openAuthModal();

    const response = await authModal.submitSignIn({
      email: 'qa-jebena-nonexistent@example.com',
      password: 'WrongPassword123!',
    });

    expect(response.status()).toBe(400);
    await expect(authModal.errorText('No account found with this email.')).toBeVisible();
  });

  test('sign-up blocks mismatched passwords with a clear message', async ({ landingPage, authModal }) => {
    await landingPage.goto();
    await landingPage.openAuthModal();
    await authModal.switchToSignUp();

    await authModal.fillSignUpForm({
      email: 'qa-jebena-mismatch@example.com',
      password: 'Password123!',
      confirmPassword: 'Password999!',
    });

    await authModal.submitEmptySignUp();

    await expect(authModal.errorText('Passwords do not match')).toBeVisible();
  });
});
