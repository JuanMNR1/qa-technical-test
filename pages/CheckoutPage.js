class CheckoutPage {
    constructor(page) {
        this.page = page;

        this.firstName = '#first-name';
        this.lastName = '#last-name';
        this.postalCode = '#postal-code';
        

        this.continueButton = '#continue';
        this.finishButton = '#finish';

        this.completeHeader = '.complete-header';
        this.itemTotal = '.summary_subtotal_label';
        this.tax = '.summary_tax_label';
        this.total = '.summary_total_label';
        this.errorMessage = '[data-test="error"]';
    }

    async fillInformation(firstName, lastName, postalCode) {
        await this.page.locator(this.firstName).fill(firstName);
        await this.page.locator(this.lastName).fill(lastName);
        await this.page.locator(this.postalCode).fill(postalCode);
    }

    async continueCheckout() {
        await this.page.locator(this.continueButton).click();
    }
    async getItemTotal() {
    const text = await this.page.locator(this.itemTotal).textContent();

    return Number(
        text.replace('Item total: $', '')
    );
}

async getTax() {
    const text = await this.page.locator(this.tax).textContent();

    return Number(
        text.replace('Tax: $', '')
    );
}

async getTotal() {
    const text = await this.page.locator(this.total).textContent();

    return Number(
        text.replace('Total: $', '')
    );
}

    async finishCheckout() {
        await this.page.locator(this.finishButton).click();
    }

    async getConfirmationMessage() {
        return await this.page.locator(this.completeHeader).textContent();
    }

async getErrorMessage() {
    return await this.page
        .locator(this.errorMessage)
        .textContent();
}
}

module.exports = { CheckoutPage };