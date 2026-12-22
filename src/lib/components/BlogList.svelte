<script lang="ts">
	import type { Snippet } from 'svelte';

	let { ordered = false, children }: { ordered?: boolean; children: Snippet } = $props();
</script>

<!-- A list in the running text of a post. Same colour and size as BlogP. Pass <li> elements. -->
<svelte:element
	this={ordered ? 'ol' : 'ul'}
	class="text-foreground/85 my-4 space-y-1 pl-6 text-base leading-relaxed {ordered ? 'list-decimal' : 'list-disc'}"
>
	{@render children()}
</svelte:element>
