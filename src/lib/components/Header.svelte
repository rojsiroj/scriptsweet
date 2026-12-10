<script lang="ts">
	import { resolve } from '$app/paths';
	import Logo from './Logo.svelte';
	import { SITE } from '#lib';
</script>

<header class="site-header">
	<div class="container bar">
		<a class="home" href={resolve('/')} aria-label="{SITE.name} home">
			<Logo />
		</a>

		<nav aria-label="Main">
			<a href={resolve('/#products')}>Products</a>
			<a href={resolve('/#approach')}>How we work</a>
		</nav>

		<a class="btn btn-primary btn-sm" href={resolve('/#products')}>Our products</a>
	</div>
</header>

<style>
	.site-header {
		position: sticky;
		top: 0;
		z-index: 50;
		background: rgb(250 250 247 / 0.85);
		backdrop-filter: saturate(180%) blur(12px);
		-webkit-backdrop-filter: saturate(180%) blur(12px);
		border-bottom: 1px solid var(--line);
	}

	.bar {
		display: flex;
		align-items: center;
		gap: 32px;
		height: 68px;
	}

	.home {
		text-decoration: none;
	}

	nav {
		display: flex;
		gap: 28px;
		margin-left: auto;
	}

	nav a {
		color: var(--ink-2);
		font-size: 0.9375rem;
		font-weight: 500;
		text-decoration: none;
		transition: color 150ms ease;
	}

	nav a:hover {
		color: var(--ink);
	}

	@media (max-width: 640px) {
		nav {
			display: none;
		}

		.btn {
			margin-left: auto;
		}
	}
</style>
