
import { test, expect } from '@playwright/test';

test.describe('Green Extrusion API + UI', () => {
    test('Articles endpoint returns valid JSON records', async ({ request }) => {
        const baseUrl = (
            process.env.BASE_URL ?? 'https://green-extrusion.eu'
        ).replace(/\/+$/, '');
        const apiBaseUrl = (
            process.env.API_BASE_URL ??
            `${baseUrl}/wp-json/wp/v2`
        ).replace(/\/+$/, '');

        const response = await request.get(`${apiBaseUrl}/posts?per_page=5`);

        expect(response.status()).toBe(200);
        expect(response.headers()['content-type']).toContain('application/json');

        const posts = await response.json() as Array<{
            id: number;
            date: string;
            slug: string;
            title: { rendered: string };
        }>;

        expect(Array.isArray(posts)).toBe(true);
        expect(posts.length).toBeGreaterThan(0);
        for (const post of posts) {
            expect(typeof post.id).toBe('number');
            expect(post.date).toBeTruthy();
            expect(post.slug).toBeTruthy();
            expect(post.title.rendered).toBeTruthy();
        }
    });

    test('Articles from API are displayed as cards on the page', async ({ request, page }) => {
        const baseUrl = (
            process.env.BASE_URL ?? 'https://green-extrusion.eu'
        ).replace(/\/+$/, '');

        const apiBaseUrl = (
            process.env.API_BASE_URL ??
            `${baseUrl}/wp-json/wp/v2`
        ).replace(/\/+$/, '');

        const apiTimeout = Number(process.env.API_TIMEOUT ?? 30000);

        const response = await request.get(
            `${apiBaseUrl}/posts?per_page=100`,
            { timeout: apiTimeout }
        );

        expect(response.status()).toBe(200);

        const posts = await response.json();

        const categoryUrl =
            `${baseUrl}/know-how/extrusion-technology/`;

        const categoryPosts = posts.filter((post: any) =>
            post.link.startsWith(categoryUrl)
        );

        await page.goto(categoryUrl, {
            waitUntil: 'domcontentloaded',
            timeout: apiTimeout
        });

        const cards = page.locator('article.get-cat-article');

        await expect(cards).toHaveCount(categoryPosts.length);
        expect(categoryPosts.length).toBeGreaterThan(0);

        for (const post of categoryPosts) {
            const card = cards.filter({
                has: page.locator(`h3 a[href="${post.link}"]`)
            });

            await expect(card).toBeVisible();

            const expectedTitle = post.title.rendered
                .replace(/&#8211;/g, '–')
                .replace(/&#8212;/g, '—')
                .replace(/&#8217;/g, '’')
                .replace(/&amp;/g, '&');

            await expect(
                card.locator('h3 a')
            ).toHaveText(expectedTitle);

            await expect(
                card.locator('h3 a')
            ).toHaveAttribute('href', post.link);

            const siblingCheck = await card.evaluate((article) => {
                const body = article.querySelector('.get-cat-article-body');

                const readingTime = body?.querySelector('.get-cat-number');
                const heading = body?.querySelector('h3');
                const description = body?.querySelector('p');

                return Boolean(
                    readingTime &&
                    heading &&
                    description &&
                    readingTime.parentElement === heading.parentElement &&
                    heading.parentElement === description.parentElement &&
                    readingTime.nextElementSibling === heading &&
                    heading.nextElementSibling === description
                );
            });

            expect(siblingCheck).toBe(true);
        }
    });
});

