import { expect, Locator, Page } from '@playwright/test';

export class BasePage {
    protected readonly page: Page;
    protected readonly baseUrl = 'https://green-extrusion.eu';

    constructor(page: Page) {
        this.page = page;
    }

    async open(path = '/') {
        await this.page.goto(`${this.baseUrl}${path}`, {
            waitUntil: 'domcontentloaded',
            timeout: 30000
        });
    }

    heading(): Locator {
        return this.page.getByRole('heading', { level: 1 });
    }

    async expectHeadingContains(text: string) {
        await expect(this.heading()).toContainText(text);
    }

    async expectTextVisible(text: string) {
        await expect(this.page.getByText(text, { exact: false }).first()).toBeVisible();
    }
}
