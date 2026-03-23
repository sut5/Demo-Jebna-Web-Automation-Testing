import { expect, test } from '../fixtures/test.js';
import { buildDynamicEmail } from '../utils/data.js';
import { hasExistingUserCredentials, hasSignupCredentials } from '../utils/env.js';

test.describe('Live auth flows @live', () => {
  test.describe.configure({ mode: 'serial' });

  test.beforeEach(async ({ landingPage, authModal, liveAuthEnv }) => {
    test.skip(!liveAuthEnv.liveAuthEnabled, 'Set LIVE_AUTH_ENABLED=true to run live auth coverage.');

    await landingPage.goto();
    await landingPage.openAuthModal();
    await authModal.expectSignInMode();
  });

  test('existing users can sign in successfully', async ({ authModal, liveAuthEnv }) => {
    test.skip(!hasExistingUserCredentials(), 'Existing user credentials are not configured.');

    const response = await authModal.submitSignIn({
      email: liveAuthEnv.existingUserEmail!,
      password: liveAuthEnv.existingUserPassword!,
    });

    expect(response.ok()).toBeTruthy();
    await expect(authModal.signInHeading).toBeHidden({ timeout: 15_000 });
  });

  test('existing users see a rejection on wrong password', async ({ authModal, liveAuthEnv }) => {
    test.skip(!hasExistingUserCredentials(), 'Existing user credentials are not configured.');

    const response = await authModal.submitSignIn({
      email: liveAuthEnv.existingUserEmail!,
      password: `${liveAuthEnv.existingUserPassword!}-wrong`,
    });

    expect(response.status()).toBe(400);
    await expect(authModal.signInHeading).toBeVisible();
  });

  test('new users can sign up when fresh credentials are provided', async ({ authModal, liveAuthEnv }) => {
    test.skip(!hasSignupCredentials(), 'Sign-up credentials are not configured.');

    await authModal.switchToSignUp();

    const signupEmail = buildDynamicEmail(liveAuthEnv.signupEmailTemplate!);
    const response = await authModal.submitSignUp({
      email: signupEmail,
      password: liveAuthEnv.signupPassword!,
      confirmPassword: liveAuthEnv.signupPassword!,
    });

    expect(response.ok()).toBeTruthy();
    await expect(authModal.createAccountHeading).toBeHidden({ timeout: 15_000 });
  });

  test('duplicate sign-up attempts are rejected when the same email is reused', async ({ authModal, liveAuthEnv }) => {
    test.skip(!hasSignupCredentials(), 'Sign-up credentials are not configured.');

    await authModal.switchToSignUp();

    const duplicateEmail = liveAuthEnv.signupEmailTemplate!.includes('{timestamp}')
      ? buildDynamicEmail(liveAuthEnv.signupEmailTemplate!.replace('{timestamp}', 'fixed-seed').replace('{random}', 'fixed'))
      : liveAuthEnv.signupEmailTemplate!;

    const firstResponse = await authModal.submitSignUp({
      email: duplicateEmail,
      password: liveAuthEnv.signupPassword!,
      confirmPassword: liveAuthEnv.signupPassword!,
    });

    test.skip(!firstResponse.ok(), 'Seed sign-up could not create the duplicate-email fixture account.');

    await authModal.expectSignUpMode();

    const secondResponse = await authModal.submitSignUp({
      email: duplicateEmail,
      password: liveAuthEnv.signupPassword!,
      confirmPassword: liveAuthEnv.signupPassword!,
    });

    expect(secondResponse.status()).toBe(400);
    await expect(authModal.createAccountHeading).toBeVisible();
  });
});
