<script lang="ts">
	import { groups } from 'd3-array';
	import LinkMaybe from '$lib/components/LinkMaybe.svelte';

	let { data } = $props();

	let exhibitionsByYear = $derived(groups(data.exhibitions, (d) => d.year));
</script>

<section class="container">
	<h2>Selected Exhibitions</h2>

	<div class="grid-year">
		{#each exhibitionsByYear as [year, exhibitions]}
			<div class="year-label">{year}</div>
			<div>
				{#each exhibitions as e}
					<article class="exhibition-item">
						<span class="exhibition-work">
							<LinkMaybe href={e.work_url}>{e.work}</LinkMaybe>
						</span>
						<span class="exhibition-dash" class:hidden={!e.show_name}>—</span>
						<span class="exhibition-show">
							<LinkMaybe href={e.show_url}>{e.show_name}</LinkMaybe>
						</span>
						<span class="exhibition-location">
							<LinkMaybe href={e.location_url}>{e.location}</LinkMaybe>
							{e.city}
						</span>
					</article>
				{/each}
			</div>
		{/each}
	</div>

	<h2>Education</h2>

	<div class="grid-year">
		<div class="year-label">2020</div>
		<div>
			<article class="exhibition-item">
				MA — Computational Arts — Goldsmiths, University of London
			</article>
		</div>
		<div class="year-label">2000</div>
		<div>
			<article class="exhibition-item">
				BSc — Computer Science — King's College, University of London
			</article>
		</div>
	</div>
</section>

<style>
	.grid-year {
		align-items: start;
	}

	.year-label {
		font-weight: var(--font-weight-normal);
		color: var(--color-text-muted);
	}

	:global(.grid-year > div:nth-child(2n)) {
		margin-bottom: var(--space-xl);
	}
</style>
