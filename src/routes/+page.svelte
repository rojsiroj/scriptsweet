<script lang="ts">
	import ProductRow from '#lib/components/ProductRow.svelte';
	import PapanPreview from '#lib/components/PapanPreview.svelte';
	import ShipmentPreview from '#lib/components/ShipmentPreview.svelte';
	import { PRINCIPLES, PRODUCTS } from '#lib';

	const linkedProducts = PRODUCTS.filter((product) => product.url !== null);
</script>

<section class="hero">
	<div class="container hero-grid">
		<div class="hero-copy">
			<span class="eyebrow">A product studio</span>
			<h1>Practical software for everyday work.</h1>
			<p class="lead">
				Scriptsweet designs, builds and runs focused products for people and small businesses. Each
				one does a single job, and does it well.
			</p>
			<div class="actions">
				<a class="btn btn-primary" href="#products">Explore our products</a>
				<a class="btn btn-secondary" href="#approach">How we work</a>
			</div>
		</div>

		<aside class="portfolio" aria-labelledby="portfolio-title">
			<h2 id="portfolio-title">Our products</h2>
			<ul>
				{#each PRODUCTS as product (product.id)}
					<li>
						<a href="#{product.id}">
							<span class="initial" aria-hidden="true">{product.name.charAt(0)}</span>
							<span class="meta">
								<span class="name">{product.name}</span>
								<span class="category">{product.category}</span>
							</span>
							<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
								<path
									d="M6 3.5 10.5 8 6 12.5"
									stroke="currentColor"
									stroke-width="1.6"
									stroke-linecap="round"
									stroke-linejoin="round"
								/>
							</svg>
						</a>
					</li>
				{/each}
			</ul>
		</aside>
	</div>
</section>

<section class="section" id="products" aria-labelledby="products-title">
	<div class="container">
		<header class="section-head">
			<span class="eyebrow">Products</span>
			<h2 id="products-title">Two products, one standard.</h2>
			<p>Each product is built to be clear on first use and dependable every day after.</p>
		</header>

		<div class="rows">
			<ProductRow product={PRODUCTS[0]}>
				{#snippet preview()}
					<PapanPreview />
				{/snippet}
			</ProductRow>

			<ProductRow product={PRODUCTS[1]} reverse>
				{#snippet preview()}
					<ShipmentPreview />
				{/snippet}
			</ProductRow>
		</div>
	</div>
</section>

<section class="section approach" id="approach" aria-labelledby="approach-title">
	<div class="container">
		<header class="section-head">
			<span class="eyebrow">How we work</span>
			<h2 id="approach-title">Simple products, carefully made.</h2>
		</header>

		<ol class="principles">
			{#each PRINCIPLES as principle, index (principle.title)}
				<li>
					<span class="number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
					<h3>{principle.title}</h3>
					<p>{principle.body}</p>
				</li>
			{/each}
		</ol>
	</div>
</section>

<section class="container" aria-labelledby="closing-title">
	<div class="closing">
		<div>
			<h2 id="closing-title">Start with the product you need.</h2>
			<p>Every Scriptsweet product works on its own. No bundle, no setup project.</p>
		</div>
		<div class="actions">
			{#each linkedProducts as product (product.id)}
				<a class="btn btn-light" href={product.url} rel="external">{product.cta}</a>
			{/each}
			<a class="btn btn-outline-light" href="#products">See all products</a>
		</div>
	</div>
</section>

<style>
	.hero {
		padding-block: 96px 88px;
		border-bottom: 1px solid var(--line);
		background:
			radial-gradient(60% 80% at 100% 0%, rgb(29 92 102 / 0.07), transparent 70%),
			linear-gradient(var(--bg), var(--bg));
	}

	.hero-grid {
		display: grid;
		grid-template-columns: 1.35fr 1fr;
		align-items: center;
		gap: 64px;
	}

	.hero-copy {
		display: grid;
		justify-items: start;
		gap: 20px;
	}

	h1 {
		font-size: clamp(2.5rem, 5.5vw, 4rem);
		font-weight: 680;
		letter-spacing: -0.035em;
		line-height: 1.05;
	}

	.lead {
		max-width: 52ch;
		color: var(--ink-2);
		font-size: 1.1875rem;
		line-height: 1.6;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 12px;
		margin-top: 8px;
	}

	.portfolio {
		padding: 24px;
		border: 1px solid var(--line);
		border-radius: var(--radius-lg);
		background: var(--surface);
		box-shadow: var(--shadow-md);
	}

	.portfolio h2 {
		margin-bottom: 12px;
		color: var(--muted);
		font-size: 0.8125rem;
		font-weight: 600;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.portfolio ul {
		display: grid;
		gap: 8px;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.portfolio a {
		display: flex;
		align-items: center;
		gap: 14px;
		padding: 14px;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		color: var(--ink);
		text-decoration: none;
		transition:
			border-color 150ms ease,
			background-color 150ms ease;
	}

	.portfolio a:hover {
		border-color: var(--brand);
		background: var(--brand-soft);
	}

	.portfolio svg {
		margin-left: auto;
		color: var(--muted);
	}

	.initial {
		display: grid;
		place-items: center;
		width: 40px;
		height: 40px;
		border-radius: 10px;
		background: var(--brand);
		color: #fff;
		font-weight: 650;
	}

	.meta {
		display: grid;
		line-height: 1.35;
	}

	.name {
		font-weight: 600;
	}

	.category {
		color: var(--muted);
		font-size: 0.875rem;
	}

	.section {
		padding-block: 112px 0;
	}

	.section-head {
		display: grid;
		justify-items: start;
		gap: 12px;
		max-width: 640px;
		margin-bottom: 64px;
	}

	.section-head h2 {
		font-size: clamp(2rem, 4vw, 2.75rem);
		letter-spacing: -0.03em;
	}

	.section-head p {
		color: var(--ink-2);
		font-size: 1.0625rem;
	}

	.rows {
		display: grid;
		gap: 112px;
	}

	.principles {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 20px;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.principles li {
		display: grid;
		align-content: start;
		gap: 10px;
		padding: 28px;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		background: var(--surface);
	}

	.number {
		color: var(--accent);
		font-size: 0.875rem;
		font-weight: 600;
		font-variant-numeric: tabular-nums;
	}

	.principles h3 {
		font-size: 1.1875rem;
	}

	.principles p {
		color: var(--ink-2);
		font-size: 0.9375rem;
	}

	.closing {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 32px;
		margin-top: 112px;
		padding: 48px;
		border-radius: var(--radius-lg);
		background: var(--ink);
		color: #fff;
	}

	.closing h2 {
		font-size: clamp(1.5rem, 3vw, 2rem);
		letter-spacing: -0.025em;
	}

	.closing p {
		margin-top: 8px;
		color: rgb(255 255 255 / 0.72);
	}

	.closing .actions {
		margin-top: 0;
	}

	.btn-light {
		background: #fff;
		color: var(--ink);
	}

	.btn-light:hover {
		background: var(--brand-soft);
	}

	.btn-outline-light {
		border-color: rgb(255 255 255 / 0.35);
		color: #fff;
	}

	.btn-outline-light:hover {
		border-color: #fff;
	}

	@media (max-width: 880px) {
		.hero {
			padding-block: 64px;
		}

		.hero-grid,
		.principles {
			grid-template-columns: 1fr;
		}

		.hero-grid {
			gap: 40px;
		}

		.section {
			padding-block: 80px 0;
		}

		.section-head {
			margin-bottom: 40px;
		}

		.rows {
			gap: 80px;
		}

		.closing {
			margin-top: 80px;
			padding: 32px 24px;
		}
	}
</style>
