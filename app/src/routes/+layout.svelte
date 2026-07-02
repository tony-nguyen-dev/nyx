<script lang="ts">
	import { Toaster } from '$lib/components/ui/sonner/index.js';
	import type { LayoutProps } from './$types';
	import favicon from '$lib/assets/favicon.svg';
	import { ModeWatcher } from 'mode-watcher';

	let { children }: LayoutProps = $props();
</script>

<!-- same toaster for every page -->
<Toaster position="top-center" richColors />
{@render children?.()}

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<ModeWatcher />
