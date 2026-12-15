const { test, expect } = require('@playwright/test');

const { LoginPage } = require('../../pages/LoginPage');
const { ProductsPage } = require('../../pages/ProductsPage');
const { CartPage } = require('../../pages/CartPage');
const { CheckoutPage } = require('../../pages/CheckoutPage');

test('Usuario puede comprar productos mas barato y mas caro', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.navigate();

    await loginPage.login(
        'standard_user',
        'secret_sauce'
    );

    await expect(page.locator('.title'))
        .toHaveText('Products');

    await productsPage.sortByPriceLowToHigh();

    await productsPage.addCheapestAndMostExpensiveProducts();

    await cartPage.goToCart();

const items = await cartPage.getCartItems();

expect(items).toBe(5);

await cartPage.checkout();

await checkoutPage.fillInformation(
    'Juan',
    'Nunez',
    '252431'
);

await checkoutPage.continueCheckout();
const subtotal = await checkoutPage.getItemTotal();
const tax = await checkoutPage.getTax();
const total = await checkoutPage.getTotal();

expect(subtotal + tax).toBeCloseTo(total, 2);

await checkoutPage.finishCheckout();

const message = await checkoutPage.getConfirmationMessage();

expect(message).toContain('Thank you for your order!');

});