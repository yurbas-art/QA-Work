import { defineConfig } from '@playwright/test';

export default defineConfig({
    testDir: './tests',
    timeout: 15000,
    use: {
        browserName: 'chromium',
        headless: true
    },
    reporter: [
    ['list'],
    ['html', {
        outputFolder: 'playwright-report',
        open: 'never'
    }]
]
});
