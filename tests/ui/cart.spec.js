const { test, expect } = require('@playwright/test');

const { LoginPage } = require('../../pages/LoginPage');
const { ProductsPage } = require('../../pages/ProductsPage');
const { CartPage } = require('../../pages/CartPage');
const { CheckoutPage } = require('../../pages/CheckoutPage');


test('Validar carrito con 3 productos y eliminar el mas caro', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.navigate();

    await loginPage.login(
        'standard_user',
        'secret_sauce'
    );

    await productsPage.addThreeProducts();

    await cartPage.goToCart();
    const cartCount = await cartPage.getCartCount();

    expect(cartCount).toBe(3);
    await cartPage.removeMostExpensiveProduct();
    const updatedCartCount = await cartPage.getCartCount();

    expect(updatedCartCount).toBe(2);
    await cartPage.checkout();

    await checkoutPage.continueCheckout();

    const error = await checkoutPage.getErrorMessage();

    expect(error).toContain('First Name is required');

    await page.pause();


});