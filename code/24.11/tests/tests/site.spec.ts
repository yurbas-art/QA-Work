import { test, expect } from '@playwright/test';
import { AboutPage } from '../pages/AboutPage';
import { AccessoriesPage } from '../pages/AccessoriesPage';
import { HomePage } from '../pages/HomePage';
import { KnowHowPage } from '../pages/KnowHowPage';
import { ProductsPage } from '../pages/ProductsPage';

test.describe('Green Extrusion website', () => {
    test('homepage displays its main heading', async ({ page }) => {
        const homePage = new HomePage(page);

        await homePage.openHome();

        await expect(homePage.mainHeading).toContainText('Laboratory Extruders');
    });

    test('products page displays its main heading', async ({ page }) => {
        const productsPage = new ProductsPage(page);

        await productsPage.openProducts();

        await expect(page.getByRole('heading', { level: 1 }))
            .toContainText('Find the right machine');
    });

    test('accessories page displays its main heading', async ({ page }) => {
        const accessoriesPage = new AccessoriesPage(page);

        await accessoriesPage.openAccessories();

        await expect(page.getByRole('heading', { level: 1 }))
            .toContainText('Accessories and Parts');
    });

    test('about page displays company information', async ({ page }) => {
        const aboutPage = new AboutPage(page);

        await aboutPage.openAbout();

        await expect(page.getByRole('heading', { level: 1 }))
            .toContainText('About Green Extrusion Technology');
        await expect(page.getByText('25+ years', { exact: false }).first())
            .toBeVisible();
    });

    test('Know How page displays its main heading', async ({ page }) => {
        const knowHowPage = new KnowHowPage(page);

        await knowHowPage.openKnowHow();

        await expect(page.getByRole('heading', { level: 1 }))
            .toContainText('Practical extrusion and recycling know-how');
    });

    test('products page contains the expected product groups', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        const productGroups = [
            'Laboratory Extruders',
            'Compact Extruders',
            'Repelletizing',
            'Granulators',
        ];

        await productsPage.openProducts();

        for (const groupName of productGroups) {
            await expect(page.getByText(groupName, { exact: false }).first())
                .toBeVisible();
        }
    });
});
