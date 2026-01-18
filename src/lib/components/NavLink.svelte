<script lang="ts">
	import { page } from '$app/state';
	import type { Snippet } from 'svelte';

	interface Props {
		href: string;
		target?: '_blank';
		children: Snippet;
	}

	let { href, target, children }: Props = $props();

	let active = $derived(page.url.pathname === href || page.url.pathname.startsWith(href + '/'));
</script>

<a {href} {target} class:active>{@render children()}</a>

<style>
	a {
		color: inherit;
		text-decoration: none;
		transition: color 0.2s;
	}

	a:hover {
		color: var(--color-link);
	}

	a.active {
		color: var(--color-link);
		font-weight: var(--font-weight-normal);
	}
</style>
