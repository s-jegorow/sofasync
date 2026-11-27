<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import '../app.css';
	let { children }: LayoutProps = $props();
</script>

<svelte:head>
    <title>Sofasync</title>
	<link rel="icon" href={favicon} />
</svelte:head>

<header class="site-header">
	<a href="/">Sofasync</a>
</header>

<main>
	{@render children()}
</main>

<style>
	.site-header {
		padding: var(--space-3) var(--space-4);
		border-bottom: 1px solid var(--color-border);
	}

	.site-header a {
		font-weight: 700;
		text-decoration: none;
	}

	main {
		padding: var(--space-4);
	}
</style>
