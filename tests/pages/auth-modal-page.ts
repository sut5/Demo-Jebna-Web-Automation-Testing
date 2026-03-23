import { expect, type APIResponse, type Locator, type Page } from '@playwright/test';

type SignInCredentials = {
  email: string;
  password: string;
};

type SignUpCredentials = SignInCredentials & {
  confirmPassword: string;
};

export class AuthModalPage {
  readonly page: Page;
  readonly closeButton: Locator;
  readonly signInHeading: Locator;
  readonly createAccountHeading: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly signInButton: Locator;
  readonly createAccountButton: Locator;
  readonly signUpSwitch: Locator;
  readonly signInSwitch: Locator;
  readonly forgotPasswordButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.closeButton = page.getByRole('button', { name: '×' });
    this.signInHeading = page.getByRole('heading', { level: 2, name: 'Sign In' });
    this.createAccountHeading = page.getByRole('heading', { level: 2, name: 'Create Account' });
    this.emailInput = page.getByRole('textbox', { name: 'Email' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password', exact: true });
    this.confirmPasswordInput = page.getByRole('textbox', { name: 'Confirm Password' });
    this.signInButton = page.getByRole('button', { name: 'Sign In', exact: true });
    this.createAccountButton = page.getByRole('button', { name: 'Create Account' });
    this.signUpSwitch = page.getByRole('button', { name: 'Sign up' });
    this.signInSwitch = page.getByRole('button', { name: 'Sign in' });
    this.forgotPasswordButton = page.getByRole('button', { name: 'Forgot password?' });
  }

  async expectSignInMode(): Promise<void> {
    await expect(this.signInHeading).toBeVisible();
    await expect(this.emailInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.signInButton).toBeVisible();
  }

  async expectSignUpMode(): Promise<void> {
    await expect(this.createAccountHeading).toBeVisible();
    await expect(this.emailInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.confirmPasswordInput).toBeVisible();
    await expect(this.createAccountButton).toBeVisible();
  }

  async switchToSignUp(): Promise<void> {
    await this.signUpSwitch.click();
    await this.expectSignUpMode();
  }

  async switchToSignIn(): Promise<void> {
    await this.signInSwitch.click();
    await this.expectSignInMode();
  }

  async close(): Promise<void> {
    await this.closeButton.click();
    await expect(this.signInHeading.or(this.createAccountHeading)).toBeHidden();
  }

  async submitEmptySignIn(): Promise<void> {
    await this.signInButton.click();
  }

  async submitEmptySignUp(): Promise<void> {
    await this.createAccountButton.click();
  }

  async fillSignInForm(credentials: SignInCredentials): Promise<void> {
    await this.emailInput.fill(credentials.email);
    await this.passwordInput.fill(credentials.password);
  }

  async fillSignUpForm(credentials: SignUpCredentials): Promise<void> {
    await this.emailInput.fill(credentials.email);
    await this.passwordInput.fill(credentials.password);
    await this.confirmPasswordInput.fill(credentials.confirmPassword);
  }

  async submitSignIn(credentials: SignInCredentials): Promise<APIResponse> {
    await this.fillSignInForm(credentials);

    const responsePromise = this.page.waitForResponse((response) =>
      response.url().includes('accounts:signInWithPassword'),
    );

    await this.signInButton.click();

    return responsePromise;
  }

  async submitSignInWithKeyboard(credentials: SignInCredentials): Promise<APIResponse> {
    await this.fillSignInForm(credentials);

    const responsePromise = this.page.waitForResponse((response) =>
      response.url().includes('accounts:signInWithPassword'),
    );

    await this.passwordInput.press('Enter');

    return responsePromise;
  }

  async submitSignUp(credentials: SignUpCredentials): Promise<APIResponse> {
    await this.fillSignUpForm(credentials);

    const responsePromise = this.page.waitForResponse((response) =>
      response.url().includes('accounts:signUp'),
    );

    await this.createAccountButton.click();

    return responsePromise;
  }

  errorText(message: string): Locator {
    return this.page.getByText(message, { exact: true });
  }

  async nativeValidationMessage(locator: Locator): Promise<string> {
    return locator.evaluate((input) => (input as HTMLInputElement).validationMessage);
  }

  async isInputValid(locator: Locator): Promise<boolean> {
    return locator.evaluate((input) => (input as HTMLInputElement).checkValidity());
  }
}
