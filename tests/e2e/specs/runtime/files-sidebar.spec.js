const { test, expect } = require('@playwright/test');
const { AppSignInScreen } = require('../../page-objects/components/auth/app-sign-in-screen');

test.describe('RUNTIME - Files Sidebar Default State', () => {
  test('should show the empty state heading', async ({ page }) => {
    await page.goto('/');

    const signIn = new AppSignInScreen(page);
    await signIn.clickSignInButton();

    await expect(
      page.locator('[data-testid="aether-blankState"]').locator('.blank-state__title')
    ).toContainText('Work with local files');
  });
});
