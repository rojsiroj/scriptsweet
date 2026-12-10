import { describe, expect, it } from 'vitest';
import { PRINCIPLES, PRODUCTS, SITE } from './site';

describe('PRODUCTS', () => {
	it('lists Papan and Efisiensi Express', () => {
		expect(PRODUCTS.map((product) => product.name)).toEqual(['Papan', 'Efisiensi Express']);
	});

	it('gives each product a unique id', () => {
		const ids = PRODUCTS.map((product) => product.id);

		expect(new Set(ids).size).toBe(ids.length);
	});

	it('uses only https URLs for product websites', () => {
		const urls = PRODUCTS.flatMap((product) => [
			...(product.url ? [product.url] : []),
			...(product.secondaryLink ? [product.secondaryLink.url] : [])
		]);

		expect(urls.length).toBeGreaterThan(0);
		for (const url of urls) {
			expect(new URL(url).protocol).toBe('https:');
		}
	});

	it('gives a secondary link only to a product that has a website', () => {
		for (const product of PRODUCTS) {
			if (product.secondaryLink) {
				expect(product.url).not.toBeNull();
				expect(product.secondaryLink.label.length).toBeGreaterThan(0);
			}
		}
	});

	it('gives each product copy and at least one highlight', () => {
		for (const product of PRODUCTS) {
			expect(product.tagline.length).toBeGreaterThan(0);
			expect(product.summary.length).toBeGreaterThan(0);
			expect(product.highlights.length).toBeGreaterThan(0);
		}
	});
});

describe('SITE', () => {
	it('names every product in the meta description', () => {
		for (const product of PRODUCTS) {
			expect(SITE.description).toContain(product.name);
		}
	});

	it('keeps the meta description at or below 160 characters', () => {
		expect(SITE.description.length).toBeLessThanOrEqual(160);
	});
});

describe('PRINCIPLES', () => {
	it('has a title and body for each principle', () => {
		for (const principle of PRINCIPLES) {
			expect(principle.title.length).toBeGreaterThan(0);
			expect(principle.body.length).toBeGreaterThan(0);
		}
	});
});
