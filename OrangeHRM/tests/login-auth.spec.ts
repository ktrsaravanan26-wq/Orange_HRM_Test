import { expect, test } from '@playwright/test';

test.use({ trace: 'off' });

test('LOGIN-008: displayed demo credentials authenticate to the dashboard', async ({
  page,
}) => {
  await page.goto(
    'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
  );

  const usernameText = await page.getByText(/^Username\s*:/).innerText();
  const passwordText = await page.getByText(/^Password\s*:/).innerText();
  const username = usernameText.split(':').slice(1).join(':').trim();
  const password = passwordText.split(':').slice(1).join(':').trim();

  expect(username.length).toBeGreaterThan(0);
  expect(password.length).toBeGreaterThan(0);

  await page.getByRole('textbox', { name: 'Username' }).fill(username);
  await page.getByRole('textbox', { name: 'Password' }).fill(password);
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/\/dashboard\/index$/);
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});
