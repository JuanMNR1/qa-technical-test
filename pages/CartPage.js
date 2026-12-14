class CartPage {
    constructor(page) {
        this.page = page;

        this.cartButton = '.shopping_cart_link';
        this.cartItems = '.cart_item';
        this.checkoutButton = '#checkout';
        this.cartBadge = '.shopping_cart_badge';
        this.cartPrices = '.inventory_item_price';
        this.removeButtons = 'button';
    }

async goToCart() {
    await this.page.locator(this.cartButton).click();

    await this.page.waitForURL('**/cart.html');
}

async getCartItems() {
    await this.page.locator(this.cartItems).first().waitFor();

    return await this.page.locator(this.cartItems).count();
}

    async checkout() {
        await this.page.locator(this.checkoutButton).click();
    }
async getCartCount() {
    const count = await this.page
        .locator(this.cartBadge)
        .textContent();

    return Number(count);
}
async removeMostExpensiveProduct() {

    const items = this.page.locator('.cart_item');

    const count = await items.count();

    let highestPrice = 0;
    let productIndex = 0;

    for (let i = 0; i < count; i++) {

        const item = items.nth(i);

        const priceText = await item
            .locator('.inventory_item_price')
            .textContent();

        const price = Number(priceText.replace('$', ''));

        console.log('Producto', i, 'precio:', price);

        if (price > highestPrice) {
            highestPrice = price;
            productIndex = i;
        }
    }

    console.log('Producto a eliminar índice:', productIndex);
    console.log('Precio mayor:', highestPrice);

    await items
        .nth(productIndex)
        .locator('button')
        .click();
}
}

module.exports = { CartPage };