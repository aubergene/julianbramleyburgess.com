<script lang="ts">
	let { data } = $props();

	let { works_index } = $derived(data);
</script>

<section class="container">
	<h1>Works</h1>
	<div class="works-grid">
		{#each works_index as { slug, name, year, lead_img }}
			<article class="work-card">
				<div class="work-card-thumb">
					{#if lead_img}
						<a href="/works/{slug}" title={name}>
							<!-- @ts-expect-error: enhanced-img types don't fully account for import.meta.glob -->
							<enhanced:img src={lead_img.default} alt={slug} />
						</a>
					{/if}
				</div>
				<div class="work-card-details">
					<h2 class="work-card-name">
						<a href="/works/{slug}">{name}</a>
					</h2>
					<div class="work-card-year">{year}</div>
				</div>
			</article>
		{/each}
	</div>
</section>

<style>
	.works-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
		gap: var(--space-lg);
		margin-top: var(--space-lg);
	}

	.work-card-details {
		padding: var(--space-md);
		padding-top: 0;
	}

	@media (max-width: 640px) {
		.works-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
