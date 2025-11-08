const { test, expect } = require('@playwright/test');
const { email, password, errorPassword } = require('../user');

test("Успешная авторизация", async ({ page }) => {  
  await page.goto("https://netology.ru/?modal=sign_in");
  
  // Ждем загрузки страницы
  await page.waitForTimeout(3000);
  
  // Альтернативные локаторы для кнопки "Войти по почте"
  // Вариант 1: По тексту
  const loginByEmail = page.locator('text=Войти по почте').first();
  await expect(loginByEmail).toBeVisible({ timeout: 10000 });
  await loginByEmail.click();

  // Ждем появления формы
  await page.waitForTimeout(2000);

  // Заполняем email
  const emailInput = page.locator('input[type="email"], input[placeholder*="Email"], input[placeholder*="Почта"]').first();
  await expect(emailInput).toBeVisible({ timeout: 5000 });
  await emailInput.fill(email);

  // Заполняем пароль
  const passwordInput = page.locator('input[type="password"]').first();
  await expect(passwordInput).toBeVisible({ timeout: 5000 });
  await passwordInput.fill(password);

  // Нажимаем кнопку входа
  const submitButton = page.locator('button[type="submit"], [data-testid="login-submit-btn"]').first();
  await expect(submitButton).toBeEnabled({ timeout: 5000 });
  await submitButton.click();

  // Ожидаем успешной авторизации
  await page.waitForTimeout(5000);
  
  // Проверяем успешную авторизацию разными способами
  try {
    // Вариант 1: Проверяем заголовок
    await expect(page.locator('h1, h2').filter({ hasText: /Моё обучение|Профиль|Личный кабинет/i })).toBeVisible({ timeout: 10000 });
  } catch (error) {
    // Вариант 2: Проверяем URL
    const currentUrl = page.url();
    if (!currentUrl.includes('profile') && !currentUrl.includes('dashboard')) {
      throw new Error('Авторизация не удалась');
    }
  }
});

test("Неуспешная авторизация", async ({ page }) => {
  await page.goto("https://netology.ru/?modal=sign_in");
  
  await page.waitForTimeout(3000);
  
  // Кнопка "Войти по почте"
  const loginByEmail = page.locator('text=Войти по почте').first();
  await expect(loginByEmail).toBeVisible({ timeout: 10000 });
  await loginByEmail.click();

  await page.waitForTimeout(2000);

  // Заполняем форму неверными данными
  const emailInput = page.locator('input[type="email"]').first();
  await expect(emailInput).toBeVisible({ timeout: 5000 });
  await emailInput.fill(email);

  const passwordInput = page.locator('input[type="password"]').first();
  await passwordInput.fill(errorPassword);

  const submitButton = page.locator('button[type="submit"]').first();
  await submitButton.click();

  // Ожидаем ошибку
  await page.waitForTimeout(3000);
  
  // Проверяем сообщение об ошибке
  const errorElement = page.locator('[data-testid="login-error-hint"], .error, .alert, [role="alert"]').first();
  await expect(errorElement).toBeVisible({ timeout: 10000 });
});