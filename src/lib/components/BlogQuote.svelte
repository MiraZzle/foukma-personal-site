<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<!-- A quotation in the running text of a post. -->
<blockquote class="not-prose border-foreground/30 text-foreground my-6 border-l-2 pl-5 text-lg leading-relaxed italic">
	{@render children()}
</blockquote>
