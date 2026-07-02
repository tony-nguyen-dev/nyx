import { db } from '$lib/server/db';
import * as table from '$lib/server/db/schema';
import { _requireLogin } from '../../(connected)/workout/+page.server';
import type { Actions } from './$types.js';
import { getAllExercises } from '$lib/server/db/repo.js';
import { fail } from '@sveltejs/kit';

export async function load() {
	const user = _requireLogin();
	const userExercise = await getAllExercises(user.id);

	const exerciseMap: Map<number, string> = new Map();
	userExercise.forEach((value) => {
		exerciseMap.set(value.id, value.name);
	});

	return {
		user,
		exerciseMap
	};
}

export const actions: Actions = {
	exercise: async ({ request }) => {
		const user = _requireLogin();
		const data = await request.formData();

		const input = {
			name: data.get('name')?.toString()
		};

		if (!input.name) {
			return fail(412, { missing: true, message: "Form is missing name's exercise input" });
		}

		await db // FIXME extract to lib method
			.insert(table.exercise)
			.values({ userId: user.id, name: input.name })
			.returning({ insertedId: table.exercise.id });
	}
};
