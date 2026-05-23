import { test, expect } from '@playwright/test';

test('homepage loads correctly', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Welcome to LaunchKit' })).toBeVisible();
  await expect(page.getByText('Your quality-first, zero-bloat')).toBeVisible();
});

test('navigation links work', async ({ page }) => {
  await page.goto('/');

  const getStartedLink = page.getByRole('link', { name: 'Get Started' });
  await expect(getStartedLink).toHaveAttribute('href', '/docs');

  const githubLink = page.getByRole('link', { name: 'GitHub' });
  await expect(githubLink).toHaveAttribute('href', 'https://github.com/benihkode/launchkit');
});
