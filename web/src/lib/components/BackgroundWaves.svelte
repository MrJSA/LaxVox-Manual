<!-- Site-wide animated wave lines, echoing the home hero. Fixed behind all content. -->
<svg class="bg-waves" viewBox="0 0 1200 800" preserveAspectRatio="none" aria-hidden="true">
	<defs>
		<linearGradient id="bg-wave-a" x1="0" x2="1">
			<stop offset="0" stop-color="#5eead4" stop-opacity="0" />
			<stop offset="0.4" stop-color="#38bdf8" stop-opacity="0.55" />
			<stop offset="1" stop-color="#a78bfa" stop-opacity="0.35" />
		</linearGradient>
		<linearGradient id="bg-wave-b" x1="0" x2="1">
			<stop offset="0" stop-color="#a78bfa" stop-opacity="0" />
			<stop offset="0.5" stop-color="#a78bfa" stop-opacity="0.4" />
			<stop offset="1" stop-color="#5eead4" stop-opacity="0.25" />
		</linearGradient>
	</defs>
	<!-- Upper band -->
	<path class="w1" d="M0 190 C 200 100, 360 280, 600 180 S 1000 70, 1200 150" stroke="url(#bg-wave-a)" />
	<path class="w3" d="M0 150 C 180 210, 380 90, 620 140 S 1020 230, 1200 110" stroke="url(#bg-wave-b)" />
	<!-- Middle band -->
	<path class="w2" d="M0 430 C 240 350, 420 500, 640 420 S 980 330, 1200 400" stroke="url(#bg-wave-b)" />
	<!-- Lower band -->
	<path class="w1" d="M0 650 C 200 560, 360 740, 600 640 S 1000 530, 1200 610" stroke="url(#bg-wave-a)" />
	<path class="w2" d="M0 690 C 240 610, 420 760, 640 680 S 980 590, 1200 660" stroke="url(#bg-wave-b)" />
	<path class="w3" d="M0 610 C 180 670, 380 550, 620 600 S 1020 690, 1200 570" stroke="url(#bg-wave-a)" />
</svg>

<style>
	.bg-waves {
		position: fixed;
		inset: 0;
		width: 100%;
		height: 100%;
		z-index: 0;
		pointer-events: none;
		opacity: 0.55;
		/* Fade the waves behind the central text column so copy stays readable. */
		--wave-mask: linear-gradient(
			90deg,
			#000 0%,
			rgb(0 0 0 / 0.75) 12%,
			rgb(0 0 0 / 0.18) 30%,
			rgb(0 0 0 / 0.18) 70%,
			rgb(0 0 0 / 0.75) 88%,
			#000 100%
		);
		-webkit-mask-image: var(--wave-mask);
		mask-image: var(--wave-mask);
	}

	@media (max-width: 860px) {
		/* On narrow screens text spans the full width, so keep waves faint everywhere. */
		.bg-waves {
			--wave-mask: linear-gradient(rgb(0 0 0 / 0.3), rgb(0 0 0 / 0.3));
		}
	}

	.bg-waves path {
		fill: none;
		stroke-width: 2.5;
		stroke-linecap: round;
		vector-effect: non-scaling-stroke;
		animation: bg-drift 14s ease-in-out infinite alternate;
	}

	.bg-waves .w2 {
		stroke-width: 2;
		animation-duration: 18s;
		animation-delay: -4s;
	}

	.bg-waves .w3 {
		stroke-width: 1.5;
		animation-duration: 22s;
		animation-delay: -9s;
	}

	@keyframes bg-drift {
		from {
			transform: translateX(-3%) translateY(0);
		}
		to {
			transform: translateX(3%) translateY(-12px);
		}
	}

	@media print {
		.bg-waves {
			display: none;
		}
	}
</style>
