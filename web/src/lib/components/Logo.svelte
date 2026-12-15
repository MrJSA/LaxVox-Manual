<script lang="ts">
	let { size = 36 }: { size?: number } = $props();
	const uid = $props.id();
</script>

<!-- Rounded gradient mark: a flexible tube dipping into water, with bubbles rising. -->
<svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
	<defs>
		<linearGradient id="lg-{uid}" x1="0" y1="0" x2="1" y2="1">
			<stop offset="0" stop-color="#5eead4" />
			<stop offset="0.5" stop-color="#38bdf8" />
			<stop offset="1" stop-color="#a78bfa" />
		</linearGradient>
	</defs>
	<rect width="48" height="48" rx="16" fill="url(#lg-{uid})" />
	<path
		d="M5 30c5-4 9-4 14 0s9 4 14 0 9-4 10-3"
		fill="none"
		stroke="#fff"
		stroke-opacity="0.4"
		stroke-width="2.5"
		stroke-linecap="round"
	/>
	<path
		d="M10 11c8 0 13 3 13 11v14"
		fill="none"
		stroke="#fff"
		stroke-opacity="0.85"
		stroke-width="4"
		stroke-linecap="round"
	/>
	<g fill="#fff">
		<circle cx="31" cy="21" r="3.2" fill-opacity="0.9" />
		<circle cx="35.5" cy="13.5" r="2.3" fill-opacity="0.7" />
		<circle cx="30" cy="9" r="1.6" fill-opacity="0.55" />
	</g>
</svg>
