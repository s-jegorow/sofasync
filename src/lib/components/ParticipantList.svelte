<script lang="ts">
	import type { Participant } from '#lib/types.ts';

	let { participants }: { participants: Participant[] } = $props();
</script>

<section class="participants">
	<h3>In this room ({participants.length})</h3>
	<ul>
		{#each participants as participant (participant.name)}
			<li>
				{participant.name}
				{#if participant.isHost}
					<span class="badge">host</span>
				{/if}
			</li>
		{/each}
	</ul>
</section>

<style>
	.participants {
		padding: var(--space-3);
		border: 1px solid var(--color-border);
		border-radius: var(--radius);
		background: var(--color-surface);
	}

	h3 {
		margin: 0 0 var(--space-2);
		font-size: 1rem;
	}

	ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	li {
		display: flex;
		align-items: center;
		gap: var(--space-2);
		padding: var(--space-1) 0;
	}

	.badge {
		padding: 0 var(--space-2);
		border-radius: var(--radius);
		background: var(--color-accent);
		color: var(--color-on-accent);
		font-size: 0.75rem;
	}
</style>
