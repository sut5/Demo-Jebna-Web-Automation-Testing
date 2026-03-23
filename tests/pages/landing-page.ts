import { expect, type Locator, type Page } from '@playwright/test';

export class LandingPage {
  readonly page: Page;
  readonly title: Locator;
  readonly subtitle: Locator;
  readonly getStartedButton: Locator;
  readonly privacyLink: Locator;
  readonly termsLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.getByRole('heading', { level: 1, name: 'Jebena' });
    this.subtitle = page.getByText(
      'The #1 dating app for Ethiopians and Eritreans. Over 1 million matches and counting.',
    );
    this.getStartedButton = page.getByRole('button', { name: 'Get Started' });
    this.privacyLink = page.getByRole('link', { name: 'Privacy' });
    this.termsLink = page.getByRole('link', { name: 'Terms' });
  }

  async goto(): Promise<void> {
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(this.title).toBeVisible();
    await expect(this.getStartedButton).toBeVisible();
  }

  async openAuthModal(): Promise<void> {
    await this.getStartedButton.click();
    await expect(this.page.getByRole('heading', { level: 2, name: 'Sign In' })).toBeVisible();
  }
}
