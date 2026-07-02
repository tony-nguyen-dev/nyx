<script lang="ts">
	import { resolve } from '$app/paths';
	import type { PageServerData } from './$types';
	import * as Card from '$lib/components/ui/card/index.js';
	import OverflowMenu from './components/OverflowMenu.svelte';

	let { data }: { data: PageServerData } = $props();
</script>

<section class="flex flex-col">
	<header class="grid grid-cols-2">
		<h1 class="text-5xl">Exercise</h1>
		<div class="flex justify-self-end">
			<OverflowMenu></OverflowMenu>
		</div>
	</header>
	<div class="grid grow items-center">
		<ul class="flex flex-row flex-wrap justify-center gap-x-2.5 gap-y-2.5">
			{#each data.exerciseMap as [i, anExercise] (i)}
				<li>
					<a href={resolve(`/(connected)/exercise/[exerciseId]`, { exerciseId: i.toString() })}>
						<Card.Root class="w-fit">
							<Card.Content>
								{anExercise}
							</Card.Content>
						</Card.Root>
					</a>
				</li>
			{/each}
		</ul>
	</div>
</section>
