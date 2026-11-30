<script lang="ts">
	import { parseLink } from '#lib/source.ts';
	import type { Source } from '#lib/types.ts';

	let { onpick }: { onpick: (source: Source) => void } = $props();

	let link = $state('');
	let error = $state('');

	function submitLink(event: SubmitEvent) {
		event.preventDefault();
		const source = parseLink(link);
		if (source === null) {
			error = 'Only YouTube and Twitch video links work.';
			return;
		}
		error = '';
		link = '';
		onpick(source);
	}

	function pickFile(files: FileList | null) {
		const file = files?.[0];
		if (file) {
			onpick({ kind: 'file', file });
		}
	}
</script>

<div class="picker">
	<form onsubmit={submitLink}>
		<input bind:value={link} placeholder="YouTube or Twitch link" />
		<button type="submit" disabled={link.trim() === ''}>Load</button>
	</form>
	<label class="file-button">
		Pick a file
		<input
			type="file"
			accept="video/*"
			hidden
			onchange={(event) => pickFile(event.currentTarget.files)}
		/>
	</label>
	{#if error}
		<p class="error">{error}</p>
	{/if}
</div>

<style>
	.picker {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-2);
	}

	form {
		display: flex;
		flex: 1;
		gap: var(--space-2);
	}

	form input {
		flex: 1;
	}

	.file-button {
		padding: var(--space-2) var(--space-3);
		border: 1px solid var(--color-border);
		border-radius: var(--radius);
		cursor: pointer;
	}

	.error {
		width: 100%;
		margin: 0;
		color: var(--color-error);
	}
</style>
