<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<h3 class="text-foreground mt-8 mb-3 text-xl font-semibold tracking-tight">
	{@render children()}
</h3>
