<!-- An illustration of a Papan page. It is decorative: the product copy beside it describes the product. -->
<div class="window" aria-hidden="true">
	<div class="chrome">
		<span class="dots"><i></i><i></i><i></i></span>
		<span class="address">papan.scriptsweet.net</span>
	</div>

	<div class="page">
		<div class="profile">
			<span class="avatar">L</span>
			<div>
				<p class="title">Lumen Studio</p>
				<p class="subtitle">Interior design · Bandung</p>
			</div>
		</div>

		<div class="block link">View portfolio</div>
		<div class="block link dragging">
			<span class="handle"><i></i><i></i><i></i></span>
			Book a consultation
		</div>
		<div class="block note">
			Open Tuesday to Saturday. Send your floor plan before the first call.
		</div>
		<div class="block image"></div>
	</div>
</div>

<style>
	.window {
		overflow: hidden;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		background: var(--surface);
		box-shadow: var(--shadow-md);
	}

	.chrome {
		display: flex;
		align-items: center;
		gap: 12px;
		padding: 10px 14px;
		border-bottom: 1px solid var(--line);
		background: var(--bg);
	}

	.dots {
		display: flex;
		gap: 6px;
	}

	.dots i {
		width: 9px;
		height: 9px;
		border-radius: 50%;
		background: var(--line-strong);
	}

	.address {
		flex: 1;
		max-width: 240px;
		margin-inline: auto;
		padding: 3px 12px;
		border-radius: 999px;
		background: var(--surface-2);
		color: var(--muted);
		font-size: 0.75rem;
		text-align: center;
	}

	.page {
		display: grid;
		gap: 10px;
		max-width: 340px;
		margin-inline: auto;
		padding: 24px 20px 28px;
	}

	.profile {
		display: flex;
		align-items: center;
		gap: 12px;
		margin-bottom: 6px;
	}

	.avatar {
		display: grid;
		place-items: center;
		width: 40px;
		height: 40px;
		border-radius: 50%;
		background: var(--brand);
		color: #fff;
		font-weight: 650;
	}

	.title {
		font-weight: 650;
		font-size: 0.9375rem;
		line-height: 1.3;
	}

	.subtitle {
		color: var(--muted);
		font-size: 0.8125rem;
	}

	.block {
		border: 1px solid var(--line);
		border-radius: var(--radius-sm);
		background: var(--surface);
		font-size: 0.8125rem;
	}

	.link {
		position: relative;
		padding: 11px 14px;
		font-weight: 550;
		text-align: center;
	}

	.dragging {
		border-color: var(--brand);
		box-shadow: 0 10px 24px -10px rgb(29 92 102 / 0.45);
		transform: translateX(10px) rotate(-1.2deg);
	}

	.handle {
		position: absolute;
		top: 50%;
		left: 12px;
		display: grid;
		gap: 2px;
		transform: translateY(-50%);
	}

	.handle i {
		width: 10px;
		height: 2px;
		border-radius: 2px;
		background: var(--muted);
	}

	.note {
		padding: 12px 14px;
		background: var(--surface-2);
		color: var(--ink-2);
		line-height: 1.5;
	}

	.image {
		height: 72px;
		background: linear-gradient(135deg, #d6e5e4 0%, #b9d0cf 45%, #e9ddd2 100%);
	}
</style>
