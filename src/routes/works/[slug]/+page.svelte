<script lang="ts">
	import LinkMaybe from '$lib/components/LinkMaybe.svelte';

	let { data } = $props();

	let { work, work_images, work_exhibitions } = $derived(data);
</script>

<section class="container">
	<div class="grid work-grid">
		<div>
			<h2>{work.name}</h2>
			<p>
				{work.year}<br />
				<span class="media-label">{work.media}</span><br />
				{work.parts}
			</p>

			{#if work_exhibitions.length > 0}
				<div class="exhibitions-section">
					<h3>Exhibitions</h3>
					{#each work_exhibitions as exhibition}
						<div class="exhibition-item">
							<span class="exhibition-year">{exhibition.year}</span>
							<span class="exhibition-show">
								<LinkMaybe href={exhibition.show_url}>{exhibition.show_name}</LinkMaybe>
							</span>
							<span class="exhibition-location">
								<LinkMaybe href={exhibition.location_url}>{exhibition.location}</LinkMaybe>
								{exhibition.city}
							</span>
						</div>
					{/each}
				</div>
			{/if}
		</div>
		<div>
			{#each work_images as img, i}
				<div class="img">
					<!-- @ts-expect-error: enhanced-img types don't fully account for import.meta.glob -->
					<enhanced:img src={img.default} alt="{work.name} {i}" loading="lazy" decoding="async" />
				</div>
			{/each}
		</div>
	</div>
</section>

<style>
	.work-grid {
		align-items: start;
	}

	.media-label {
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
	}

	.img {
		margin-bottom: 1em;
	}

	.exhibitions-section {
		margin-top: var(--space-lg);
	}

	.exhibitions-section h3 {
		font-size: var(--font-size-lg);
		margin-bottom: var(--space-md);
	}

	.exhibition-item {
		margin-bottom: var(--space-md);
	}

	.exhibition-year {
		display: inline-block;
		font-size: var(--font-size-sm);
		color: var(--color-text-muted);
		margin-right: var(--space-sm);
	}

	.exhibition-show {
		display: inline;
		font-weight: var(--font-weight-normal);
	}

	.exhibition-location {
		display: block;
		font-size: var(--font-size-sm);
		color: var(--color-text-muted);
	}
</style>
