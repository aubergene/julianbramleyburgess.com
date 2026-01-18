import { works } from '$lib/data/works.js';
import { groups } from 'd3-array';

import type { PageServerLoad } from './$types';

const works_index = works.map(({ slug, name, year, media, images }) => {
	const lead_img = images[0];
	return {
		slug,
		name,
		year,
		media,
		lead_img,
	};
});

const works_by_media = groups(works_index, (d) => d.media);

export const load: PageServerLoad = async () => {
	return {
		works_by_media,
		title: 'Works',
		description: 'A portfolio of art works by Julian Bramley Burgess',
	};
};
