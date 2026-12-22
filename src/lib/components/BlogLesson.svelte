<script lang="ts">
	import type { Snippet } from 'svelte';
	import { reveal } from '$lib/actions/reveal';

	let { number, title, children }: { number: number; title: string; children?: Snippet } = $props();
</script>

<!-- A numbered lesson, set apart from the running text: the lesson itself, then an optional explanation.
     The yellow bar is the duck yellow. -->
<aside use:reveal id="lesson-{number}" class="reveal not-prose my-10 scroll-mt-24 border-l-[3px] border-[#ffc91f] py-1 pl-5">
	<p class="text-muted-foreground text-xs font-semibold tracking-[0.2em] uppercase">
		Lesson #{number}<span class="sr-only">: </span>
	</p>
	<p class="text-foreground mt-2 text-xl leading-snug font-semibold tracking-tight text-balance sm:text-2xl">
		{title}
	</p>
	{#if children}
		<p class="text-foreground/85 mt-3 text-base leading-relaxed">
			{@render children()}
		</p>
	{/if}
</aside>
