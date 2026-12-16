
import { test, expect } from '@playwright/test';

test('FitLife login page should display correctly', async ({ page }) => {
  await page.goto('http://localhost:5173');

  await expect(page.getByRole('heading', { name: 'Welcome Back!' })).toBeVisible();

  await expect(page.getByPlaceholder('Enter your email')).toBeVisible();

  await expect(page.getByPlaceholder('Enter your password')).toBeVisible();

  await expect(page.getByRole('button', { name: 'LOGIN TO FITLIFE' })).toBeVisible();
});
