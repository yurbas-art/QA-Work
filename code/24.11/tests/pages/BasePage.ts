
import { Page, Locator } from '@playwright/test';

export class BasePage {
    protected readonly page: Page;
    protected readonly baseUrl: string;

    constructor(page: Page) {
        this.page = page;
        this.baseUrl = (
            process.env.BASE_URL ?? 'https://green-extrusion.eu'
        ).replace(/\/+$/, '');
    }

    async open(path = ''): Promise<void> {
        await this.page.goto(`${this.baseUrl}${path}`, {
            waitUntil: 'domcontentloaded',
            timeout: Number(process.env.API_TIMEOUT ?? 30000)
        });
    }

    async click(locator: Locator): Promise<void> {
        await locator.click();
    }

    async getText(locator: Locator): Promise<string> {
        return await locator.innerText();
    }

    async isVisible(locator: Locator): Promise<boolean> {
        return await locator.isVisible();
    }

    async getTitle(): Promise<string> {
        return await this.page.title();
    }

    async waitForVisible(locator: Locator): Promise<void> {
        await locator.waitFor({ state: 'visible' });
    }
}

