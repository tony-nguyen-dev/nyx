<script lang="ts">
	import { EllipsisVertical } from '@lucide/svelte';
	import * as DropdownMenu from '$lib/components/ui/dropdown-menu/index.js';
	import * as Dialog from '$lib/components/ui/dialog/index.js';
	import * as InputGroup from '$lib/components/ui/input-group/index.js';
	import { Button } from '$lib/components/ui/button/index.js';
	// import { enhance } from '$app/forms';
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger>
		<EllipsisVertical size={34} />
	</DropdownMenu.Trigger>
	<DropdownMenu.Content>
		<DropdownMenu.Item onSelect={(e) => e.preventDefault()}>
			<Dialog.Root>
				<Dialog.Trigger class="w-full text-left">Add exercise</Dialog.Trigger>
				<Dialog.Content>
					<Dialog.Header>
						<Dialog.Title class="text-xl">Create a new exercise</Dialog.Title>
					</Dialog.Header>
					<form method="post" action="?/exercise" class="grid gap-2">
						<div class="grid gap-1">
							<label for="name" class="w-full text-sm">Name :</label>
							<InputGroup.Root>
								<InputGroup.Input
									name="name"
									placeholder="Bench press"
									autocomplete="off"
									required
								/>
							</InputGroup.Root>
						</div>
						<Button variant="outline" type="submit" class="justify-self-end">Send</Button>
					</form>
				</Dialog.Content>
			</Dialog.Root>
		</DropdownMenu.Item>
	</DropdownMenu.Content>
</DropdownMenu.Root>
