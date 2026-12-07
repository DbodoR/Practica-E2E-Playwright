import { test, expect } from '../fixtures/fixtures';

test.describe('Flujo E2E de compra en Advantage Online Shopping', () => {
  test('agregar producto al carrito y avanzar al checkout con sesión iniciada', async ({ shopPage, page }) => {
    // 1. Verificar que la sesión del setup está activa en la barra superior
    await expect(page.locator('#menuUserLink .hi-user')).toBeVisible();

    // 2. Navegar a la categoría Laptops y seleccionar un equipo
    await shopPage.selectCategory('laptopsImg');
    await shopPage.selectProductByName('HP Pavilion 15z Touch Laptop');

    // 3. Agregar al carrito y validar que el ícono muestre 1 producto
    await shopPage.addToCart();
    await expect(shopPage.cartBadge).toHaveText('1');

    // 4. Entrar al carrito y proceder al pago (Order Payment)
    await shopPage.goToCart();
    await shopPage.proceedToCheckout();

    // 5. Verificar que estamos en la sección de detalles de envío/pago del usuario
    await expect(page.locator('#userSection')).toBeVisible();
  });
});