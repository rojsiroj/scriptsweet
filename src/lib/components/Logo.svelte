<script lang="ts">
	import { SITE } from '#lib';
</script>

<span class="logo">
	<svg
		class="mark"
		width="32"
		height="32"
		viewBox="0 0 100 100"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		aria-hidden="true"
	>
		<text
			x="50"
			y="22"
			font-size="22"
			font-weight="800"
			fill="currentColor"
			text-anchor="middle"
			dominant-baseline="middle"
			font-family="sans-serif"
		>
			S
		</text>
		<path d="M40 40 Q 50 35 60 40" stroke="currentColor" stroke-width="6" stroke-linecap="round" />
		<circle cx="29" cy="48" r="17" stroke="currentColor" stroke-width="6" />
		<circle cx="32" cy="48" r="5" fill="currentColor" />
		<circle cx="71" cy="48" r="17" stroke="currentColor" stroke-width="6" />
		<circle cx="68" cy="48" r="5" fill="currentColor" />
		<path
			d="M22 64 L 32 77 L 43 84 L 57 84 L 68 77 L 78 64"
			stroke="currentColor"
			stroke-width="4"
			stroke-linecap="round"
			stroke-linejoin="round"
		/>
	</svg>
	<span class="wordmark">{SITE.name}</span>
</span>

<style>
	.logo {
		display: inline-flex;
		align-items: center;
		gap: 10px;
		color: var(--ink);
	}

	.mark {
		flex-shrink: 0;
		color: var(--brand);
	}

	.wordmark {
		font-size: 1.125rem;
		font-weight: 680;
		letter-spacing: -0.02em;
	}
</style>
