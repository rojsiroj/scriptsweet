<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';

	const isNotFound = $derived(page.status === 404);
</script>

<svelte:head>
	<title>{isNotFound ? 'Page not found' : 'Error'} — Scriptsweet</title>
</svelte:head>

<section class="container error">
	<span class="eyebrow">Error {page.status}</span>
	<h1>{isNotFound ? 'This page does not exist.' : 'Something went wrong.'}</h1>
	<p>
		{isNotFound
			? 'The address may be wrong, or the page may have moved.'
			: 'Please try again in a moment.'}
	</p>
	<a class="btn btn-primary" href={resolve('/')}>Go to the homepage</a>
</section>

<style>
	.error {
		display: grid;
		justify-items: start;
		gap: 16px;
		padding-block: 120px 40px;
	}

	h1 {
		font-size: clamp(2rem, 4vw, 2.75rem);
		letter-spacing: -0.03em;
	}

	p {
		color: var(--ink-2);
		margin-bottom: 8px;
	}
</style>
