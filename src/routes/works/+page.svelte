<script lang="ts">
	let { data } = $props();

	let { works_by_media } = $derived(data);
</script>

<section class="container">
	<h1>Works</h1>

	{#each works_by_media as [media, works]}
		<div class="media-section">
			<h2 class="media-title">{media}</h2>
			<div class="works-grid">
				{#each works as { slug, name, year, lead_img }}
					<a href="/works/{slug}" class="work-card" title={name}>
						<div class="work-card-thumb">
							{#if lead_img}
								<!-- @ts-expect-error: enhanced-img types don't fully account for import.meta.glob -->
								<enhanced:img src={lead_img.default} alt={slug} loading="lazy" decoding="async" />
							{/if}
						</div>
						<div class="work-card-details">
							<h3 class="work-card-name">{name}</h3>
							<div class="work-card-year">{year}</div>
						</div>
					</a>
				{/each}
			</div>
		</div>
	{/each}
</section>

<style>
	.media-section {
		margin-bottom: var(--space-xl);
	}

	.media-title {
		font-size: var(--font-size-lg);
		color: var(--color-text-muted);
		text-transform: uppercase;
		letter-spacing: 0.05em;
		margin-bottom: var(--space-lg);
		margin-top: var(--space-xl);
	}

	.media-section:first-of-type .media-title {
		margin-top: var(--space-lg);
	}

	.works-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
		gap: var(--space-lg);
	}

	.work-card {
		display: block;
		text-decoration: none;
		color: inherit;
		transition: opacity 0.2s;
	}

	.work-card:hover {
		opacity: 0.8;
	}

	.work-card-thumb {
		aspect-ratio: 1;
		overflow: hidden;
		background-color: var(--color-bg-secondary);
		border-radius: var(--radius-md);
	}

	.work-card-thumb img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: center;
	}

	.work-card-details {
		padding: var(--space-md) 0;
	}

	.work-card-name {
		font-size: var(--font-size-base);
		margin-bottom: var(--space-xs);
		color: var(--color-text);
	}

	.work-card-year {
		font-size: var(--font-size-sm);
		color: var(--color-text-muted);
	}

	@media (max-width: 640px) {
		.works-grid {
			grid-template-columns: 1fr;
		}

		.work-card-thumb {
			aspect-ratio: auto;
		}
	}
</style>
