<script lang="ts">
	import BlogFigure from '$lib/components/BlogFigure.svelte';

	// Data assets and the links between them.
	const assets = [
		[32, 34],
		[78, 74],
		[112, 26],
		[150, 66],
		[190, 32],
		[46, 104],
		[182, 106]
	];
	const links = [
		[0, 1],
		[1, 2],
		[2, 3],
		[3, 4],
		[1, 5],
		[3, 6],
		[0, 2],
		[1, 3]
	];

	// Row and column rules of the table.
	const rows = [44, 68, 92];
	const columns = [80, 150];
</script>

<BlogFigure caption="Three steps, each simpler than the one before. The dashed layers are the ones we never got to.">
	<div class="grid gap-8 sm:grid-cols-3 sm:gap-6">
		<div>
			<p class="text-muted-foreground text-xs font-semibold tracking-[0.2em] uppercase">The ambition</p>
			<p class="text-foreground mt-1 text-sm font-medium">A formal ontology</p>
			<svg
				viewBox="0 0 220 130"
				class="mt-3 w-full max-w-[280px]"
				role="img"
				aria-label="Two dashed layers: verification and reasoning on top, a formal ontology of data assets and their relationships below."
			>
				<g class="stroke-muted-foreground fill-none stroke-[1.25]" stroke-dasharray="4 4">
					<rect x="10" y="12" width="200" height="42" rx="8" />
					<rect x="10" y="64" width="200" height="54" rx="8" />
				</g>
				<text x="110" y="37" text-anchor="middle" class="fill-foreground text-[12px] font-medium">
					Verification, reasoning
				</text>
				<text x="110" y="88" text-anchor="middle" class="fill-foreground text-[12px] font-medium">Formal ontology</text>
				<text x="110" y="104" text-anchor="middle" class="fill-muted-foreground text-[10px]">
					meaning of data assets
				</text>
			</svg>
		</div>

		<div>
			<p class="text-muted-foreground text-xs font-semibold tracking-[0.2em] uppercase">What we built</p>
			<p class="text-foreground mt-1 text-sm font-medium">A knowledge graph</p>
			<svg
				viewBox="0 0 220 130"
				class="mt-3 w-full max-w-[280px]"
				role="img"
				aria-label="A handful of data assets linked to each other through metadata and relationships."
			>
				<g class="stroke-muted-foreground/70 fill-none stroke-[1.25]">
					{#each links as [a, b]}
						<line x1={assets[a][0]} y1={assets[a][1]} x2={assets[b][0]} y2={assets[b][1]} />
					{/each}
				</g>
				{#each assets as [cx, cy]}
					<circle {cx} {cy} r="7" class="fill-background stroke-foreground stroke-[1.25]" />
				{/each}
			</svg>
		</div>

		<div>
			<p class="text-muted-foreground text-xs font-semibold tracking-[0.2em] uppercase">Where we ended up</p>
			<p class="text-foreground mt-1 text-sm font-medium">A relational representation</p>
			<svg
				viewBox="0 0 220 130"
				class="mt-3 w-full max-w-[280px]"
				role="img"
				aria-label="A plain table with rows and columns."
			>
				<rect x="10" y="20" width="200" height="96" rx="8" class="stroke-foreground fill-none stroke-[1.25]" />
				<rect x="10" y="20" width="200" height="24" rx="8" class="fill-foreground/10" />
				<g class="stroke-muted-foreground/70 fill-none stroke-[1.25]">
					{#each rows as y}
						<line x1="10" y1={y} x2="210" y2={y} />
					{/each}
					{#each columns as x}
						<line x1={x} y1="20" x2={x} y2="116" />
					{/each}
				</g>
			</svg>
		</div>
	</div>
</BlogFigure>
