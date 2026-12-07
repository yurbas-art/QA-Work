import { test, expect } from '@playwright/test';

const postsUrl = 'https://green-extrusion.eu/wp-json/wp/v2/posts?per_page=5';

test.describe('Green Extrusion WordPress API', () => {
    test('GET posts endpoint responds successfully with JSON', async ({ request }) => {
        const response = await request.get(postsUrl);

        expect(response.status()).toBe(200);
        expect(response.headers()['content-type']).toContain('application/json');
    });

    test('posts response contains valid article data', async ({ request }) => {
        const response = await request.get(postsUrl);
        const posts = await response.json();

        expect(Array.isArray(posts)).toBe(true);
        expect(posts.length).toBeGreaterThan(0);

        for (const post of posts) {
            expect(post).toHaveProperty('id');
            expect(post).toHaveProperty('date');
            expect(post).toHaveProperty('slug');
            expect(post).toHaveProperty('title');
            expect(typeof post.title.rendered).toBe('string');
            expect(post.title.rendered.length).toBeGreaterThan(0);
        }
    });
});
