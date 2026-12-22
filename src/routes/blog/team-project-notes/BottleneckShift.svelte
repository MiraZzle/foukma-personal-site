<script lang="ts">
	import BlogFigure from '$lib/components/BlogFigure.svelte';

	// Ten open pull requests, queued in front of the narrow part.
	const queue = [
		[128, 70],
		[116, 62],
		[116, 78],
		[104, 56],
		[104, 70],
		[104, 84],
		[92, 50],
		[92, 63],
		[92, 77],
		[92, 90]
	];
</script>

<BlogFigure
	caption="Each dot is a pull request, and yellow marks the bottleneck. AI doesn't eliminate engineering bottlenecks. It moves them."
>
	<div class="grid gap-8 sm:grid-cols-2 sm:gap-6">
		<div>
			<p class="text-muted-foreground text-xs font-semibold tracking-[0.2em] uppercase">Before</p>
			<p class="text-foreground mt-1 text-sm font-medium">Code generation is the bottleneck</p>
			<svg
				viewBox="0 0 320 140"
				class="mt-3 w-full"
				role="img"
				aria-label="A pipe that is narrow where code is written and wide where it is reviewed and integrated. Pull requests arrive one at a time."
			>
				<path
					d="M10 63 H150 C165 63 165 40 180 40 H310 V100 H180 C165 100 165 77 150 77 H10 Z"
					class="fill-secondary stroke-muted-foreground/70 stroke-[1.25]"
				/>
				<rect x="10" y="63" width="140" height="14" fill="#ffc91f" />
				<circle cx="0" cy="70" r="5" fill="#101014" class="pr pr-slow" />
				<circle cx="250" cy="70" r="5" class="fill-foreground" />
				<text x="80" y="124" text-anchor="middle" class="fill-foreground text-[11px] font-semibold">Code generation</text>
				<text x="245" y="124" text-anchor="middle" class="fill-muted-foreground text-[11px]">
					Review and integration
				</text>
			</svg>
		</div>

		<div>
			<p class="text-muted-foreground text-xs font-semibold tracking-[0.2em] uppercase">With agents</p>
			<p class="text-foreground mt-1 text-sm font-medium">Review and integration are the bottleneck</p>
			<svg
				viewBox="0 0 320 140"
				class="mt-3 w-full"
				role="img"
				aria-label="The same pipe reversed: wide where code is written, narrow where it is reviewed and integrated. Ten pull requests wait in front of the narrow part."
			>
				<path
					d="M10 40 H140 C155 40 155 63 170 63 H310 V77 H170 C155 77 155 100 140 100 H10 Z"
					class="fill-secondary stroke-muted-foreground/70 stroke-[1.25]"
				/>
				<rect x="170" y="63" width="140" height="14" fill="#ffc91f" />
				{#each queue as [cx, cy]}
					<circle {cx} {cy} r="5" class="fill-foreground" />
				{/each}
				<circle cx="160" cy="70" r="5" fill="#101014" class="pr pr-slow" />
				<text x="85" y="30" text-anchor="middle" class="fill-muted-foreground text-[10.5px]">
					ten or more open pull requests
				</text>
				<text x="75" y="124" text-anchor="middle" class="fill-muted-foreground text-[11px]">Code generation</text>
				<text x="240" y="124" text-anchor="middle" class="fill-foreground text-[11px] font-semibold">
					Review and integration
				</text>
			</svg>
		</div>
	</div>
</BlogFigure>

<style>
	/* One pull request squeezing through the narrow part. Parked mid-way when motion is reduced. */
	.pr {
		translate: 75px 0;
	}

	@media (prefers-reduced-motion: no-preference) {
		.pr-slow {
			animation: squeeze 5s linear infinite;
		}
	}

	@keyframes squeeze {
		from {
			translate: 14px 0;
			opacity: 0;
		}
		12% {
			opacity: 1;
		}
		88% {
			opacity: 1;
		}
		to {
			translate: 136px 0;
			opacity: 0;
		}
	}
</style>
