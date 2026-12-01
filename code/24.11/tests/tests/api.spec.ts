import { test, expect } from '@playwright/test';

test.describe('Green Extrusion API', () => {
    test('GET request returns a list of articles', async ({ request }) => {
        const response = await request.get(
            'https://green-extrusion.eu/wp-json/wp/v2/posts?per_page=5'
        );

        expect(response.status()).toBe(200);
        expect(response.headers()['content-type']).toContain('application/json');

        const posts = await response.json();

        expect(Array.isArray(posts)).toBe(true);
        expect(posts.length).toBeGreaterThan(0);

        expect(posts[0]).toHaveProperty('id');
        expect(posts[0]).toHaveProperty('date');
        expect(posts[0]).toHaveProperty('slug');
        expect(posts[0]).toHaveProperty('title');

        expect(posts[0].title.rendered).not.toBe('');
    });
});

