<script lang="ts">
	import '../../app.css';
	import type { LayoutProps } from './$types';
	import NavBar from '../components/NavBar.svelte';

	let { data, children }: LayoutProps = $props();
</script>

<div class="flex w-full flex-col">
	<main class="grid grow auto-rows-min gap-y-2 overflow-y-auto px-3 py-3">
		{@render children?.()}
	</main>
	<NavBar userInfo={data.userInfo} />
</div>
