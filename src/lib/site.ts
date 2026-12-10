export const SITE = {
	name: 'Scriptsweet',
	domain: 'scriptsweet.net',
	url: 'https://www.scriptsweet.net',
	title: 'Scriptsweet — Practical software for everyday work',
	description:
		'Scriptsweet is a product studio. We build and run products: Papan, a page builder for links and notes, and Efisiensi Express, parcel delivery and logistics.'
} as const;

export type ProductLink = {
	label: string;
	url: string;
};

export type Product = {
	id: string;
	name: string;
	category: string;
	tagline: string;
	summary: string;
	highlights: readonly string[];
	/** The public website of the product. Null when the product has no public website yet. */
	url: string | null;
	cta: string;
	/** A second link, for example a sign-in page for partners. */
	secondaryLink?: ProductLink;
};

export const PRODUCTS: readonly Product[] = [
	{
		id: 'papan',
		name: 'Papan',
		category: 'Page builder',
		tagline: 'One page for your links and notes.',
		summary:
			'Stack links, notes and images as blocks, drag them into order, and share one short link that always shows the latest version.',
		highlights: [
			'Blocks for links, text, images and dividers',
			'Drag and drop to set the order',
			'Pages stay private until you publish them'
		],
		url: 'https://papan.scriptsweet.net',
		cta: 'Open Papan'
	},
	{
		id: 'efisiensi-express',
		name: 'Efisiensi Express',
		category: 'Delivery and logistics',
		tagline: 'Parcel delivery and logistics across Indonesia.',
		summary:
			'Send parcels to any city at a fair price. Check the rate first, then follow each shipment by its receipt number. Businesses also get freight, distribution and fleet rental.',
		highlights: [
			'Shipment tracking by receipt number',
			'Rate check and nearest-agent search',
			'Freight, distribution and fleet rental for businesses'
		],
		url: 'https://efisiensi.scriptsweet.net',
		cta: 'Visit Efisiensi Express',
		secondaryLink: {
			label: 'Agent dashboard',
			url: 'https://efisiensi-dashboard.scriptsweet.net'
		}
	}
];

export type Principle = {
	title: string;
	body: string;
};

export const PRINCIPLES: readonly Principle[] = [
	{
		title: 'One job per product',
		body: 'Each product has a clear purpose. A narrow scope keeps it fast to learn and easy to rely on.'
	},
	{
		title: 'Plain language',
		body: 'Clear labels and direct instructions. Nothing between you and the task you came to do.'
	},
	{
		title: 'Built and run in-house',
		body: 'We design, build and operate every product ourselves, and we keep improving it after launch.'
	}
];
