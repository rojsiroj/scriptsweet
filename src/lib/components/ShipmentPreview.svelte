<script lang="ts">
	type StepState = 'done' | 'current' | 'next';

	interface Step {
		label: string;
		detail: string;
		state: StepState;
	}

	const STEPS: readonly Step[] = [
		{ label: 'Picked up', detail: 'Jakarta · 08:12', state: 'done' },
		{ label: 'At sorting hub', detail: 'Jakarta · 13:40', state: 'done' },
		{ label: 'Out for delivery', detail: 'Bandung · 07:55', state: 'current' },
		{ label: 'Delivered', detail: 'Estimated today', state: 'next' }
	];
</script>

<!-- An illustration of a shipment tracking view. It is decorative and shows example data only. -->
<div class="card" aria-hidden="true">
	<div class="head">
		<div>
			<p class="label">Example shipment</p>
			<p class="receipt">ER 0000 0000 0000</p>
		</div>
		<span class="status">In transit</span>
	</div>

	<div class="route">
		<div>
			<p class="label">From</p>
			<p class="city">Jakarta</p>
		</div>
		<span class="line"></span>
		<div class="to">
			<p class="label">To</p>
			<p class="city">Bandung</p>
		</div>
	</div>

	<ol>
		{#each STEPS as step (step.label)}
			<li class={step.state}>
				<span class="dot"></span>
				<div>
					<p class="step">{step.label}</p>
					<p class="detail">{step.detail}</p>
				</div>
			</li>
		{/each}
	</ol>
</div>

<style>
	.card {
		display: grid;
		gap: 20px;
		max-width: 400px;
		margin-inline: auto;
		padding: 22px;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		background: var(--surface);
		box-shadow: var(--shadow-md);
	}

	.head {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 12px;
	}

	.label {
		color: var(--muted);
		font-size: 0.75rem;
		font-weight: 500;
	}

	.receipt {
		font-size: 1rem;
		font-weight: 650;
		font-variant-numeric: tabular-nums;
		letter-spacing: 0.02em;
	}

	.status {
		padding: 4px 10px;
		border-radius: 999px;
		background: var(--brand-soft);
		color: var(--brand);
		font-size: 0.75rem;
		font-weight: 600;
		white-space: nowrap;
	}

	.route {
		display: flex;
		align-items: center;
		gap: 14px;
		padding: 14px 16px;
		border-radius: var(--radius-sm);
		background: var(--surface-2);
	}

	.city {
		font-size: 0.9375rem;
		font-weight: 600;
	}

	.to {
		text-align: right;
	}

	.line {
		flex: 1;
		height: 0;
		border-top: 2px dashed var(--line-strong);
	}

	ol {
		display: grid;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	li {
		position: relative;
		display: flex;
		gap: 14px;
		padding-bottom: 16px;
	}

	li:last-child {
		padding-bottom: 0;
	}

	li:not(:last-child)::before {
		content: '';
		position: absolute;
		top: 16px;
		bottom: 0;
		left: 6px;
		width: 2px;
		background: var(--line);
	}

	li.done:not(:last-child)::before {
		background: var(--brand);
	}

	.dot {
		position: relative;
		flex-shrink: 0;
		width: 14px;
		height: 14px;
		margin-top: 3px;
		border: 2px solid var(--line-strong);
		border-radius: 50%;
		background: var(--surface);
	}

	.done .dot {
		border-color: var(--brand);
		background: var(--brand);
	}

	.current .dot {
		border-color: var(--brand);
		box-shadow: 0 0 0 4px var(--brand-soft);
	}

	.step {
		font-size: 0.875rem;
		font-weight: 600;
		line-height: 1.4;
	}

	.next .step {
		color: var(--muted);
		font-weight: 500;
	}

	.detail {
		color: var(--muted);
		font-size: 0.8125rem;
	}
</style>
