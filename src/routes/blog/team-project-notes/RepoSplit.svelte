<script lang="ts">
	import BlogFigure from '$lib/components/BlogFigure.svelte';

	// Top-left corners of the four services, in both drawings.
	const split = [
		[20, 24],
		[180, 24],
		[20, 124],
		[180, 124]
	];
	const shared = [
		[40, 50],
		[176, 50],
		[40, 116],
		[176, 116]
	];
</script>

<BlogFigure
	caption="Split across repositories, a coding agent has no complete view of the codebase and every change has to be coordinated between repositories. In one repository it sees everything."
>
	<div class="grid gap-8 sm:grid-cols-2 sm:gap-6">
		<div>
			<p class="text-muted-foreground text-xs font-semibold tracking-[0.2em] uppercase">What we built</p>
			<p class="text-foreground mt-1 text-sm font-medium">Multiple repositories for separate microservices</p>
			<svg
				viewBox="0 0 320 200"
				class="mt-3 w-full"
				role="img"
				aria-label="Four services, each in its own repository, loosely joined by dashed lines. A coding agent is attached to one repository only."
			>
				<g class="stroke-muted-foreground/70 fill-none stroke-[1.25]" stroke-dasharray="3 4">
					<line x1="140" y1="52" x2="180" y2="52" />
					<line x1="140" y1="152" x2="180" y2="152" />
					<line x1="80" y1="80" x2="80" y2="124" />
					<line x1="240" y1="80" x2="240" y2="124" />
				</g>
				{#each split as [x, y], i}
					<g opacity={i === 0 ? 1 : 0.5}>
						<rect
							{x}
							{y}
							width="120"
							height="56"
							rx="8"
							class="fill-none stroke-[1.25] {i === 0 ? 'stroke-foreground' : 'stroke-muted-foreground'}"
						/>
						<text x={x + 60} y={y + 27} text-anchor="middle" class="fill-foreground text-[12px] font-medium">
							microservice
						</text>
						<text x={x + 60} y={y + 42} text-anchor="middle" class="fill-muted-foreground text-[10px]">
							own repository
						</text>
					</g>
				{/each}
				<rect x="30" y="14" width="88" height="20" rx="10" fill="#ffc91f" />
				<text x="74" y="28" text-anchor="middle" fill="#101014" class="text-[10.5px] font-semibold">coding agent</text>
			</svg>
		</div>

		<div>
			<p class="text-muted-foreground text-xs font-semibold tracking-[0.2em] uppercase">What we needed</p>
			<p class="text-foreground mt-1 text-sm font-medium">One monolithic repository</p>
			<svg
				viewBox="0 0 320 200"
				class="mt-3 w-full"
				role="img"
				aria-label="Four modules inside one repository, joined by solid lines. The coding agent is attached to the whole repository."
			>
				<rect x="20" y="24" width="280" height="156" rx="10" class="stroke-foreground fill-none stroke-[1.25]" />
				<g class="stroke-muted-foreground/70 fill-none stroke-[1.25]">
					<line x1="144" y1="72" x2="176" y2="72" />
					<line x1="144" y1="138" x2="176" y2="138" />
					<line x1="92" y1="94" x2="92" y2="116" />
					<line x1="228" y1="94" x2="228" y2="116" />
				</g>
				{#each shared as [x, y]}
					<rect {x} {y} width="104" height="44" rx="8" class="stroke-muted-foreground fill-none stroke-[1.25]" />
					<text x={x + 52} y={y + 26} text-anchor="middle" class="fill-foreground text-[12px] font-medium">
						module
					</text>
				{/each}
				<rect x="30" y="14" width="88" height="20" rx="10" fill="#ffc91f" />
				<text x="74" y="28" text-anchor="middle" fill="#101014" class="text-[10.5px] font-semibold">coding agent</text>
			</svg>
		</div>
	</div>
</BlogFigure>
