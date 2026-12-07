import { expect, test, type Page } from '@playwright/test';

const loginUrl =
  'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';

async function openLoginPage(page: Page) {
  await page.goto(loginUrl);
}


test.beforeEach(async ({ page }) => {
  await openLoginPage(page);
}
);

test('LOGIN-001: login page loads', async ({ page }) => {
  await openLoginPage(page);

  await expect(page).toHaveTitle('OrangeHRM');
  await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  await expect(page.getByRole('img', { name: 'company-branding' })).toBeVisible();
  await expect(page.getByRole('img', { name: 'orangehrm-logo' })).toBeVisible();
});

test('LOGIN-002: username accepts input', async ({ page }) => {
  await openLoginPage(page);
  const username = page.getByRole('textbox', { name: 'Username' });

  await username.fill('inventory-test-user');

  await expect(username).toHaveValue('inventory-test-user');
});

test('LOGIN-003: password is masked', async ({ page }) => {
  await openLoginPage(page);
  const password = page.getByRole('textbox', { name: 'Password' });

  await password.fill('non-sensitive-test-value');

  await expect(password).toHaveAttribute('type', 'password');
  await expect(password).toHaveValue('non-sensitive-test-value');
});

test('LOGIN-004: empty credentials show required-field feedback', async ({ page }) => {
  await openLoginPage(page);
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/\/auth\/login$/);
  await expect(page.getByText('Required', { exact: true })).toHaveCount(2);
});

test('LOGIN-005: username without password shows required-field feedback', async ({
  page,
}) => {
  await openLoginPage(page);
  await page.getByRole('textbox', { name: 'Username' }).fill('inventory-test-user');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/\/auth\/login$/);
  await expect(page.getByText('Required', { exact: true })).toBeVisible();
});

test('LOGIN-006: password without username shows required-field feedback', async ({
  page,
}) => {
  await openLoginPage(page);
  await page.getByRole('textbox', { name: 'Password' }).fill('non-sensitive-test-value');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/\/auth\/login$/);
  await expect(page.getByText('Required', { exact: true })).toBeVisible();
});

test('LOGIN-007: invalid credentials are rejected', async ({ page }) => {
  await openLoginPage(page);
  await page.getByRole('textbox', { name: 'Username' }).fill('invalid-user-for-tests');
  await page.getByRole('textbox', { name: 'Password' }).fill('invalid-password-for-tests');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByText('Invalid credentials')).toBeVisible();
  await expect(page).toHaveURL(/\/auth\/login$/);
});

test('LOGIN-009: password recovery opens the reset-password page', async ({ page }) => {
  await openLoginPage(page);
  await page.getByText('Forgot your password?').click();

  await expect(page).toHaveURL(/\/auth\/requestPasswordResetCode$/);
  await expect(page.getByRole('heading', { name: 'Reset Password' })).toBeVisible();
  await expect(
    page.getByText('Please enter your username to identify your account to reset your password'),
  ).toBeVisible();
});

test('LOGIN-010: login form can be operated with the keyboard', async ({ page }) => {
  await openLoginPage(page);
  await page.keyboard.press('Tab');

  const username = page.getByRole('textbox', { name: 'Username' });
  const password = page.getByRole('textbox', { name: 'Password' });
  const loginButton = page.getByRole('button', { name: 'Login' });

  await expect(username).toBeFocused();
  await page.keyboard.type('keyboard-test-user');
  await page.keyboard.press('Tab');
  await expect(password).toBeFocused();
  await page.keyboard.type('non-sensitive-test-value');
  await page.keyboard.press('Tab');
  await expect(loginButton).toBeFocused();
  await page.keyboard.press('Enter');

  await expect(page.getByText('Invalid credentials')).toBeVisible();
});

test('LOGIN-011: social and company links have destinations', async ({ page }) => {
  await openLoginPage(page);

  const expectedLinks = [
    'https://www.linkedin.com/company/orangehrm/mycompany/',
    'https://www.facebook.com/OrangeHRM/',
    'https://twitter.com/orangehrm?lang=en',
    'https://www.youtube.com/c/OrangeHRMInc',
    'http://www.orangehrm.com',
  ];

  for (const href of expectedLinks) {
    await expect(page.locator(`a[href="${href}"]`)).toHaveCount(1);
  }
});

test('LOGIN-012: footer displays version and company information', async ({ page }) => {
  await openLoginPage(page);

  await expect(page.getByText('OrangeHRM OS 5.9')).toBeVisible();
  await expect(page.getByRole('link', { name: 'OrangeHRM, Inc' })).toBeVisible();
  await expect(page.getByText(/© 2005 - \d{4}/)).toBeVisible();
});

test('LOGIN-013: login form remains usable at mobile and desktop sizes', async ({
  page,
}) => {
  await openLoginPage(page);

  for (const viewport of [
    { width: 375, height: 812 },
    { width: 1280, height: 800 },
  ]) {
    await page.setViewportSize(viewport);
    await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasHorizontalOverflow).toBe(false);
  }
});
