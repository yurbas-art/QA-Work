import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
    readonly mainHeading: Locator;
    readonly header: Locator;
    readonly footer: Locator;
    readonly navigationLinks: Locator;

    constructor(page: Page) {
        super(page);

        this.mainHeading = page.locator('h1');
        this.header = page.locator('header');
        this.footer = page.locator('footer');
        this.navigationLinks = page.locator('header a[href]');
    }

    async openHome(): Promise<void> {
        await this.open('/');
    }

    async openProducts(): Promise<void> {
        await this.open('/products/');
    }

    async openContact(): Promise<void> {
        await this.open('/contact/');
    }

    async checkHeading(): Promise<boolean> {
        return await this.isVisible(this.mainHeading);
    }

    async getHeadingText(): Promise<string> {
        return await this.getText(this.mainHeading);
    }
}

