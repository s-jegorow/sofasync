<script lang="ts">
	import { page } from '$app/state';
	import PlayerArea from '#lib/components/PlayerArea.svelte';
	import SourcePicker from '#lib/components/SourcePicker.svelte';
	import ParticipantList from '#lib/components/ParticipantList.svelte';
	import type { Participant, Source } from '#lib/types.ts';

	let source = $state<Source | null>(null);
	let copied = $state(false);

	const participants: Participant[] = [
		{ name: 'Sebastian', isHost: true },
		{ name: 'Guest', isHost: false }
	];

	async function copyInviteLink() {
		await navigator.clipboard.writeText(page.url.href);
		copied = true;
	}
</script>

<div class="room">
	<header class="room-header">
		<h2>Room {page.params.id}</h2>
		<button onclick={copyInviteLink}>{copied ? 'Copied' : 'Copy invite link'}</button>
	</header>
	<div class="room-main">
		<PlayerArea {source} />
		<SourcePicker onpick={(picked) => (source = picked)} />
	</div>
	<aside>
		<ParticipantList {participants} />
	</aside>
</div>

<style>
	.room {
		display: grid;
		grid-template-columns: 1fr 240px;
		gap: var(--space-4);
	}

	.room-header {
		grid-column: 1 / -1;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.room-header h2 {
		margin: 0;
	}

	.room-main {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
	}
</style>
