<script lang="ts">
	import { page } from '$app/state';
	import { parseLink } from '#lib/source.ts';

	let link = $state('');
	let source = $derived(parseLink(link));
</script>

<h2>Room {page.params.id}</h2>

<input bind:value={link} placeholder="YouTube or Twitch link" />

{#if source === null}
	<p>No valid link yet.</p>
{:else if source.kind === 'youtube'}
	<p>YouTube video: {source.videoId}</p>
{:else if source.kind === 'twitch'}
	<p>Twitch video: {source.videoId}</p>
{/if}
