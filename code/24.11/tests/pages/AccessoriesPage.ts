import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AccessoriesPage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    async openAccessories() {
        await this.open('/accessories-and-parts/');
    }
}
