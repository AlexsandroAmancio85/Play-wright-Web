// @ts-check
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();

});

test('login qazando', async ({ page }) => {
  await page.goto('/register');
  await page.locator('#user').fill('Alexsandro Amancio')
  await page.locator('#email').fill('alex@teste.com')
  await page.locator('#password').fill('123456')
  await page.getByRole('button', { name: 'Cadastrar' }).click()
  await expect(page.getByRole('heading', { name: 'Cadastro realizado!' })).toBeVisible();
});


test('cadastro nome vazio', async ({ page }) => {
  await page.goto('/register');
  await page.locator('#user').fill('')
  await page.locator('#email').fill('alex@teste.com')
  await page.locator('#password').fill('123456')
  await page.getByRole('button', { name: 'Cadastrar' }).click()
  await expect(page.getByText('O campo nome deve ser prenchido')).toBeVisible();
});

test('cadastro email vazio', async ({ page }) => {
  await page.goto('/register');
  await page.locator('#user').fill('Alexsandro Amancio')
  await page.locator('#email').fill('')
  await page.locator('#password').fill('123456')
  await page.getByRole('button', { name: 'Cadastrar' }).click()
  await expect(page.getByText('O campo e-mail deve ser prenchido corretamente')).toBeVisible();
});

test('cadastro senha inválida', async ({ page }) => {
  await page.goto('/register');
  await page.locator('#user').fill('Alexsandro Amancio')
  await page.locator('#email').fill('alex@teste.com')
  await page.locator('#password').fill('123')
  await page.getByRole('button', { name: 'Cadastrar' }).click()
  await expect(page.getByText('O campo senha deve ter pelo menos 6 dígitos')).toBeVisible();
});