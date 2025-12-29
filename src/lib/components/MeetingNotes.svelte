<script lang="ts">
	import Grid from './Grid.svelte';

	let { aspectRatio = 1.5 } = $props<{ aspectRatio?: number }>();
</script>

<div class="meeting-notes">
	<header class="header">
		<div class="field field-title">
			<span class="label">Title:</span>
			<div class="line"></div>
		</div>
		<div class="field">
			<span class="label">Date:</span>
			<div class="line"></div>
		</div>
		<div class="field">
			<span class="label">Time:</span>
			<div class="line"></div>
		</div>
	</header>

	<section class="section topics">
		<h2 class="section-header">Topics</h2>
		<div class="section-content">
			<Grid display="dotted" {aspectRatio} />
		</div>
	</section>

	<section class="section notes">
		<h2 class="section-header">Notes</h2>
		<div class="section-content">
			<Grid display="dotted" {aspectRatio} />
		</div>
	</section>

	<section class="section follow-ups">
		<h2 class="section-header">Follow Ups</h2>
		<div class="section-content">
			<Grid display="dotted" {aspectRatio} />
		</div>
	</section>
</div>

<style lang="scss">
	.meeting-notes {
		display: flex;
		flex-direction: column;
		width: 100%;
		height: 100%;
		padding: 1rem;
	}

	.header {
		display: flex;
		gap: 1rem;
		padding: 0.7rem 0.75rem 0.5rem;
		margin-bottom: 0.5rem;
		border: 2px solid var(--outline);
		border-radius: var(--radius-1);

		.field {
			display: flex;
			align-items: flex-end;
			gap: 0.5rem;

			.label {
				font-weight: var(--font-weight-7);
				font-size: 0.75em;
				white-space: nowrap;
				padding-bottom: 0.1rem;
			}

			.line {
				flex: 1;
				border-bottom: 1px solid var(--outline);
				min-width: 3rem;
				height: 0.8rem;
			}
		}

		.field-title {
			flex: 2;
		}
	}

	.section {
		display: flex;
		flex-direction: column;

		.section-header {
			font-weight: var(--font-weight-7);
			font-size: 0.95em;
			padding: 0.5rem 0 0.75rem;
		}

		.section-content {
			flex: 1;
			position: relative;
		}
	}

	.topics {
		flex: 2;
	}

	.notes {
		flex: 5;
	}

	.follow-ups {
		flex: 2;
	}
</style>
