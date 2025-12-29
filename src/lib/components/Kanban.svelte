<script lang="ts">
	let { aspectRatio = 1.5 } = $props();

	// Calculate number of cards that will fit based on aspect ratio
	// Each card needs ~3 lines of space, with headers and spacing
	const numCards = $derived(Math.floor((aspectRatio > 1 ? 8 : 6)));
</script>

<div class="kanban">
	<div class="column">
		<div class="header">TODO</div>
		<div class="cards">
			{#each Array(numCards) as _, i (i)}
				<div class="card"></div>
			{/each}
		</div>
	</div>
	<div class="column">
		<div class="header">DOING</div>
		<div class="cards">
			{#each Array(numCards) as _, i (i)}
				<div class="card"></div>
			{/each}
		</div>
	</div>
	<div class="column">
		<div class="header">DONE</div>
		<div class="cards">
			{#each Array(numCards) as _, i (i)}
				<div class="card"></div>
			{/each}
		</div>
	</div>
</div>

<style lang="scss">
	.kanban {
		width: 100%;
		height: 100%;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 1rem;
		padding: 1rem 1.5rem;
	}

	.column {
		display: flex;
		flex-direction: column;
		height: 100%;
		border: 1px solid var(--outline);
		border-radius: 0.25rem;
		overflow: hidden;
	}

	.header {
		font-size: 0.9rem;
		font-weight: var(--font-weight-bold);
		text-align: center;
		padding: 0.5rem;
		background-color: var(--outline-low);
		border-bottom: 1px solid var(--outline);
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	.cards {
		flex: 1;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		padding: 0.75rem 0.5rem;
		overflow: hidden;
	}

	.card {
		flex: 1;
		min-height: 0;
		border: 1px solid var(--outline);
		border-radius: 0.25rem;
		position: relative;
		background-image: radial-gradient(
			circle at 1px 1px,
			var(--dots-color) 1px,
			transparent 1px
		);
		background-position: 8px 8px;
		background-size: 24px 24px;
	}

	@media print {
		.kanban {
			padding: 0.5rem 1rem;
			gap: 0.75rem;
		}

		.header {
			font-size: 0.75rem;
			padding: 0.375rem;
		}

		.cards {
			gap: 0.5rem;
			padding: 0.5rem 0.375rem;
		}

		.card {
			border-radius: 0.125rem;
		}
	}
</style>
