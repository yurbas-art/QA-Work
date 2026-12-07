import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductsPage } from '../pages/ProductsPage';
import { AccessoriesPage } from '../pages/AccessoriesPage';
import { AboutPage } from '../pages/AboutPage';
import { KnowHowPage } from '../pages/KnowHowPage';

test.describe('Green Extrusion website', () => {
    test('homepage displays its main heading and content', async ({ page }) => {
        const homePage = new HomePage(page);

        await homePage.openHome();
        await homePage.expectHeadingContains('Laboratory Extruders');
    });

    test('products page displays its main heading', async ({ page }) => {
        const productsPage = new ProductsPage(page);

        await productsPage.openProducts();
        await productsPage.expectHeadingContains('Find the right machine');
    });

    test('accessories page displays its main heading', async ({ page }) => {
        const accessoriesPage = new AccessoriesPage(page);

        await accessoriesPage.openAccessories();
        await accessoriesPage.expectHeadingContains('Accessories and Parts');
        await accessoriesPage.expectMainContentVisible();
    });

    test('about page displays company information', async ({ page }) => {
        const aboutPage = new AboutPage(page);

        await aboutPage.openAbout();
        await aboutPage.expectHeadingContains('About Green Extrusion Technology');
        await aboutPage.expectTextVisible('25+ years');
    });

    test('Know How page displays its main heading', async ({ page }) => {
        const knowHowPage = new KnowHowPage(page);

        await knowHowPage.openKnowHow();
        await knowHowPage.expectHeadingContains('Practical extrusion and recycling know-how');
    });

    test('products page contains the expected product groups (data-driven)', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        const productGroups = [
            'Laboratory Extruders',
            'Compact Extruders',
            'Repelletizing',
            'Granulators'
        ];

        await productsPage.openProducts();

        for (const groupName of productGroups) {
            await productsPage.expectProductSection(groupName);
        }
    });
});
