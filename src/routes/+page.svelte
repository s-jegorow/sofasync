<script lang="ts">
	import { goto } from '$app/navigation';
	import { createRoomId } from '#lib/rooms.ts';

	// room for now, rooms will maybe become sofas later on
	let roomCode = $state('');
	let canJoin = $derived(roomCode.trim() !== '');

	function createRoom() {
		goto(`/room/${createRoomId()}`);
	}

	function joinRoom(event: SubmitEvent) {
		event.preventDefault();
		goto(`/room/${roomCode.trim()}`);
	}
</script>

<section class="start">
	<h1>Sofasync</h1>
	<p>Watch together, even when you're not on the same sofa.</p>
	<button onclick={createRoom}>Create a room</button>
	<form onsubmit={joinRoom}>
		<input bind:value={roomCode} placeholder="Room code" />
		<button type="submit" disabled={!canJoin}>Join</button>
	</form>
</section>

<style>
	.start {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-3);
		margin-top: var(--space-5);
		text-align: center;
	}

	h1 {
		margin: 0;
		font-size: 3rem;
	}

	p {
		margin: 0;
		color: var(--color-muted);
	}

	form {
		display: flex;
		gap: var(--space-2);
	}
</style>
