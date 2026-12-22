<script lang="ts">
	import type { Snippet } from 'svelte';
	import { reveal } from '$lib/actions/reveal';

	let { caption, children }: { caption?: string; children: Snippet } = $props();
</script>

<!-- A diagram or illustration inside a post. Ruled above and below instead of boxed. -->
<figure use:reveal class="reveal not-prose border-border my-10 border-y py-6">
	{@render children()}
	{#if caption}
		<figcaption class="text-muted-foreground mt-5 text-xs leading-relaxed">{caption}</figcaption>
	{/if}
</figure>
