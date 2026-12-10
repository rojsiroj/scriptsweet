<script lang="ts">
	import { resolve } from '$app/paths';
	import Logo from './Logo.svelte';
	import { PRODUCTS, SITE } from '#lib';

	const year = new Date().getFullYear();
</script>

<footer class="site-footer">
	<div class="container">
		<div class="top">
			<div class="brand">
				<Logo />
				<p>A product studio for practical, everyday software.</p>
			</div>

			<div class="columns">
				<div>
					<h2>Products</h2>
					<ul>
						{#each PRODUCTS as product (product.id)}
							<li>
								{#if product.url}
									<a href={product.url} rel="external">{product.name}</a>
								{:else}
									<span>{product.name}</span>
								{/if}
							</li>
						{/each}
					</ul>
				</div>
				<div>
					<h2>Studio</h2>
					<ul>
						<li><a href={resolve('/#approach')}>How we work</a></li>
						<li><a href={resolve('/#products')}>All products</a></li>
					</ul>
				</div>
			</div>
		</div>

		<div class="bottom">
			<p>© {year} {SITE.name}. All rights reserved.</p>
			<p>{SITE.domain}</p>
		</div>
	</div>
</footer>

<style>
	.site-footer {
		margin-top: 96px;
		border-top: 1px solid var(--line);
		background: var(--surface);
	}

	.top {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 48px;
		padding-block: 56px 40px;
	}

	.brand {
		display: grid;
		gap: 14px;
		max-width: 320px;
	}

	.brand p {
		color: var(--muted);
		font-size: 0.9375rem;
	}

	.columns {
		display: flex;
		gap: 72px;
	}

	h2 {
		margin-bottom: 14px;
		font-size: 0.8125rem;
		font-weight: 600;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--ink);
	}

	ul {
		display: grid;
		gap: 10px;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	li {
		color: var(--muted);
		font-size: 0.9375rem;
	}

	li a {
		color: var(--ink-2);
		text-decoration: none;
	}

	li a:hover {
		color: var(--brand);
	}

	.bottom {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 12px;
		padding-block: 24px 32px;
		border-top: 1px solid var(--line);
		color: var(--muted);
		font-size: 0.875rem;
	}
</style>
