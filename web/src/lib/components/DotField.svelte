<script lang="ts">
	/**
	 * Page-wide dot grid behind all content. The dots are invisible at rest and only
	 * light up (in the brand gradient) in a soft circle around the mouse cursor.
	 */
	let field: HTMLElement;
	let lit = $state(false);
	let raf = 0;

	function track(e: PointerEvent) {
		if (e.pointerType !== 'mouse') return;
		cancelAnimationFrame(raf);
		raf = requestAnimationFrame(() => {
			field.style.setProperty('--hx', `${e.clientX}px`);
			field.style.setProperty('--hy', `${e.clientY}px`);
			lit = true;
		});
	}
	// `relatedTarget` is null when the pointer leaves the window.
	const unlight = (e: PointerEvent) => {
		if (!e.relatedTarget) lit = false;
	};
</script>

<svelte:document onpointermove={track} onpointerout={unlight} />

<div class="field" class:lit bind:this={field} aria-hidden="true">
	<div class="spot">
		<div class="dots"></div>
	</div>
</div>

<style>
	.field {
		position: fixed;
		inset: 0;
		z-index: 0;
		pointer-events: none;
	}

	/* Outer layer: only the circle around the cursor is visible. */
	.spot {
		position: absolute;
		inset: 0;
		opacity: 0;
		transition: opacity 0.5s var(--ease);
		--spot: radial-gradient(240px circle at var(--hx, -999px) var(--hy, -999px), #000, transparent);
		mask-image: var(--spot);
		-webkit-mask-image: var(--spot);
	}

	.lit .spot {
		opacity: 0.75;
	}

	/* Inner layer: the brand gradient, cut into a dot grid. */
	.dots {
		position: absolute;
		inset: 0;
		background: var(--grad);
		--dot: radial-gradient(#000 1.4px, transparent 1.7px);
		mask-image: var(--dot);
		mask-size: 28px 28px;
		-webkit-mask-image: var(--dot);
		-webkit-mask-size: 28px 28px;
	}

	@media (hover: none), print {
		.field {
			display: none;
		}
	}
</style>
