<script lang="ts">
	import type { Source } from '#lib/types.ts';

	let { source }: { source: Source | null } = $props();
</script>

<div class="player">
	{#if source === null}
		<p>No video yet. Paste a link or pick a file.</p>
	{:else if source.kind === 'youtube'}
		<p>YouTube video: {source.videoId}</p>
	{:else if source.kind === 'twitch'}
		<p>Twitch video: {source.videoId}</p>
	{:else}
		<p>File: {source.file.name}</p>
	{/if}
</div>

<style>
	.player {
		display: flex;
		align-items: center;
		justify-content: center;
		aspect-ratio: 16 / 9;
		border: 1px dashed var(--color-border);
		border-radius: var(--radius);
		background: var(--color-surface);
		color: var(--color-muted);
	}
</style>
