import { Page } from '@playwright/test';

export class ProductsPage {
    readonly page: Page;
    readonly title;

    constructor(page: Page) {
        this.page = page; [cite: 79]
        this.title = page.locator('.product_label'); [cite: 78, 80]
    }

    async verifyIsOnProductsPage() {
        await this.title.waitFor(); [cite: 87]
    }
}