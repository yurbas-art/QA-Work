import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class KnowHowPage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    async openKnowHow() {
        await this.open('/know-how/');
    }
}
