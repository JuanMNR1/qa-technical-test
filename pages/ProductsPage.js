class ProductsPage {
  constructor(page) {
    this.page = page;
    this.productContainer = '.inventory_item';
    this.productPrice = '.inventory_item_price';
    this.addButton = '.btn_inventory';
  }

  async sortByPriceLowToHigh() {
    await this.page.selectOption(
      '.product_sort_container',
      'lohi'
    );
  }
  async getProducts() {
  return await this.page.locator(this.productContainer).all();
}
async getProductPrices() {
  const products = await this.getProducts();

  const prices = [];

  for (const product of products) {
    const priceText = await product
      .locator(this.productPrice)
      .textContent();

    prices.push(Number(priceText.replace('$', '')));
  }

  return prices;
}
async getCheapestPrice() {
  const prices = await this.getProductPrices();

  return Math.min(...prices);
}
async getMostExpensivePrice() {
  const prices = await this.getProductPrices();

  return Math.max(...prices);
}
async getProductByPrice(targetPrice) {
  const products = await this.getProducts();

  for (const product of products) {
    const priceText = await product
      .locator(this.productPrice)
      .textContent();

    const price = Number(priceText.replace('$', ''));

    if (price === targetPrice) {
      return product;
    }
  }
}
async addProductToCart(product) {
  await product.locator(this.addButton).click();
}
async addCheapestAndMostExpensiveProducts() {
  const cheapestPrice = await this.getCheapestPrice();
  const expensivePrice = await this.getMostExpensivePrice();

  const cheapestProduct = await this.getProductByPrice(cheapestPrice);
  const expensiveProduct = await this.getProductByPrice(expensivePrice);

  await this.addProductToCart(cheapestProduct);
  await this.addProductToCart(expensiveProduct);
}

async addThreeProducts() {
    const products = this.page.locator('.inventory_item');

    const count = await products.count();

    for (let i = 0; i < 3; i++) {
        await products
            .nth(i)
            .locator('button')
            .click();
    }
}
}

module.exports = { ProductsPage };