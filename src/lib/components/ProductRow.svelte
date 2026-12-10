<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { Product } from '#lib';

	interface Props {
		product: Product;
		/** Put the preview on the left on wide screens. */
		reverse?: boolean;
		preview: Snippet;
	}

	let { product, reverse = false, preview }: Props = $props();
</script>

<article class="row" class:reverse id={product.id} aria-labelledby="{product.id}-name">
	<div class="copy">
		<span class="eyebrow">{product.category}</span>
		<h3 id="{product.id}-name">{product.name}</h3>
		<p class="tagline">{product.tagline}</p>
		<p class="summary">{product.summary}</p>

		<ul>
			{#each product.highlights as highlight (highlight)}
				<li>
					<svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
						<circle cx="10" cy="10" r="9" fill="var(--brand-soft)" />
						<path
							d="m6 10.2 2.6 2.6L14 7.4"
							stroke="var(--brand)"
							stroke-width="1.8"
							stroke-linecap="round"
							stroke-linejoin="round"
						/>
					</svg>
					{highlight}
				</li>
			{/each}
		</ul>

		{#if product.url}
			<div class="actions">
				<a class="btn btn-primary" href={product.url} rel="external">
					{product.cta}
					<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
						<path
							d="M3 8h10m0 0L9 4m4 4-4 4"
							stroke="currentColor"
							stroke-width="1.6"
							stroke-linecap="round"
							stroke-linejoin="round"
						/>
					</svg>
				</a>
				{#if product.secondaryLink}
					<a class="btn btn-secondary" href={product.secondaryLink.url} rel="external">
						{product.secondaryLink.label}
					</a>
				{/if}
			</div>
		{:else}
			<p class="pending">Website coming soon.</p>
		{/if}
	</div>

	<div class="preview">
		{@render preview()}
	</div>
</article>

<style>
	.row {
		display: grid;
		grid-template-columns: 1fr 1.05fr;
		align-items: center;
		gap: 64px;
	}

	.reverse .copy {
		order: 2;
	}

	.copy {
		display: grid;
		justify-items: start;
		gap: 16px;
	}

	h3 {
		font-size: clamp(1.75rem, 3vw, 2.25rem);
	}

	.tagline {
		font-size: 1.1875rem;
		font-weight: 550;
		color: var(--ink);
		letter-spacing: -0.01em;
	}

	.summary {
		color: var(--ink-2);
		max-width: 46ch;
	}

	ul {
		display: grid;
		gap: 10px;
		margin: 8px 0 12px;
		padding: 0;
		list-style: none;
	}

	li {
		display: flex;
		align-items: center;
		gap: 10px;
		color: var(--ink-2);
		font-size: 0.9375rem;
	}

	li svg {
		flex-shrink: 0;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 12px;
	}

	.pending {
		color: var(--muted);
		font-size: 0.9375rem;
		font-weight: 500;
	}

	.preview {
		padding: 28px;
		border: 1px solid var(--line);
		border-radius: var(--radius-lg);
		background:
			radial-gradient(circle at 1px 1px, rgb(16 37 43 / 0.07) 1px, transparent 0) 0 0 / 18px 18px,
			var(--surface-2);
	}

	@media (max-width: 880px) {
		.row {
			grid-template-columns: 1fr;
			gap: 32px;
		}

		.reverse .copy {
			order: 0;
		}
	}

	@media (max-width: 480px) {
		.preview {
			padding: 16px;
		}
	}
</style>
