import { test, expect } from '@playwright/test';

test.describe('Green Extrusion API + UI', () => {
    test('Articles from API are displayed as cards on the page', async ({ request, page }) => {

        const response = await request.get(
            'https://green-extrusion.eu/wp-json/wp/v2/posts?per_page=100'
        );
        
        expect(response.status()).toBe(200);
        const posts = await response.json();

        
        const categoryUrl =
            'https://green-extrusion.eu/know-how/extrusion-technology/';

        const categoryPosts = posts.filter((post: any) =>
            post.link.startsWith(categoryUrl)
        );

        
        await page.goto(categoryUrl, {
            waitUntil: 'domcontentloaded',
            timeout: 30000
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
