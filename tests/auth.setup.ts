import { test as setup, expect } from '@playwright/test';

const authFile = 'playwright/.auth/user.json';

setup('registrar usuario, iniciar sesión y guardar estado', async ({ page }) => {
  // Generar usuario
  const suffix = Date.now().toString().slice(-6);
  const uniqueUsername = `${process.env.USER_PREFIX}_${suffix}`;
  const password = process.env.USER_PASSWORD!;

  // 1. Ir a la página principal y abrir modal de usuario
  await page.goto('/');
  await page.locator('#menuUser').click();

  // 2. Ir al formulario de registro
  await page.locator('.create-new-account').click();

  // 3. Llenar campos obligatorios de registro
  await page.locator('input[name="usernameRegisterPage"]').fill(uniqueUsername);
  await page.locator('input[name="emailRegisterPage"]').fill(`${uniqueUsername}@test.com`);
  await page.locator('input[name="passwordRegisterPage"]').fill(password);
  await page.locator('input[name="confirm_passwordRegisterPage"]').fill(password);

  // Aceptar términos y hacer clic en REGISTER
  await page.locator('input[name="i_agree"]').check();
  await page.locator('#register_btn').click();

  // 4. Confirmar que el registro inició sesión automáticamente
  const userHeader = page.locator('#menuUserLink .hi-user');
  await expect(userHeader).toHaveText(uniqueUsername, { timeout: 15000 });

  // 5. Cerrar sesión y volver a iniciar sesión para probar explícitamente el login
  await page.locator('#menuUserLink').click();
  await page.locator('#loginMiniTitle label[translate="Sign_out"]').click();
  await expect(userHeader).toBeHidden();

  await page.locator('#menuUser').click();
  await page.locator('input[name="username"]').fill(uniqueUsername);
  await page.locator('input[name="password"]').fill(password);
  await page.locator('input[name="remember_me"]').check();
  await page.locator('#sign_in_btn').click();

  // 6. Confirmar login exitoso antes de guardar cookies y localStorage
  await expect(userHeader).toHaveText(uniqueUsername, { timeout: 15000 });
  await page.waitForTimeout(1000);

  // 7. Guardar la sesión en playwright/.auth/user.json
  await page.context().storageState({ path: authFile });
});