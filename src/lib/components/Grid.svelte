<script lang="ts">
	import type { Collection } from '$lib';

	let {
		display = 'dotted' as Collection['type'],
		columns = undefined as number | undefined,
		lines = undefined as number | undefined,
		aspectRatio = 1.5,
	} = $props();

	const type = $derived(
		display.startsWith('lined') ||
			display.startsWith('numbered') ||
			display.startsWith('todo')
			? 'lined'
			: display.startsWith('dotted') || display.startsWith('grid')
				? 'grid'
				: display === 'blank'
					? 'blank'
					: 'special',
	);
	const size = $derived(
		display.endsWith('large') ? 'large' : display.endsWith('small') ? 'small' : 'medium',
	);
	const cols = $derived(
		type === 'lined' ? columns ?? 1 : size === 'small' ? 30 : size === 'medium' ? 25 : 20,
	);
	const numLines = $derived(
		lines ?? (size === 'small' ? 40 : size === 'medium' ? 35 : 30),
	);
</script>

{#if display.startsWith('dotted')}
	<div class="dots">
		<div
            class="dots-{size}"
            class:thin={display.startsWith('dotted-thin')}
        ></div>
	</div>
{/if}

{#if display.startsWith('grid')}
	<div class="grid" style:--cols={cols}>
		{#each new Array(Math.ceil(cols * cols * aspectRatio)) as _, i (i)}
			<div
				class="line"
				class:last-col={i % cols === cols - 1}
            >
			</div>
		{/each}
	</div>
{/if}

{#if type === 'lined'}
	<div class="lined" style:--cols={cols} style:--lines={numLines}>
		{#each new Array(Math.ceil(numLines * cols)) as _, i (i)}
			{#if display.startsWith('numbered')}
				<div class="line">{i + 1}&#41;</div>
			{:else if display.startsWith('todo')}
				<div class="line todo">☐</div>
			{:else}
				<div class="line"></div>
			{/if}
		{/each}
	</div>
{/if}

<style lang="scss">
	.dots {
		display: grid;
		height: 100%;
		width: 100%;
		padding: 0 32px;
        image-rendering: pixelated;
        image-rendering: crisp-edges;
		.dots-small {
			grid-column: 1 / 1;
			grid-row: 1 / 1;
            background-image: url('/dots-small.png');
			background-position: 20px 0px;
            background-size: 40px 40px;
			height: 100%;
			width: 100%;
		}
        .dots-small.thin {
            background-image: url('/dots-thin-small.png');
        }
		.dots-medium {
			grid-column: 1 / 1;
			grid-row: 1 / 1;
            background-image: url('/dots-medium.png');
			background-position: 24px 0px;
            background-size: 48px 48px;
			height: 100%;
			width: 100%;
		}
        .dots-medium.thin {
            background-image: url('/dots-thin-medium.png');
        }
		.dots-large {
			grid-column: 1 / 1;
			grid-row: 1 / 1;
            background-image: url('/dots-large.png');
			background-position: 30px 0px;
            background-size: 60px 60px;
			height: 100%;
			width: 100%;
		}
        .dots-large.thin {
            background-image: url('/dots-thin-large.png');
        }
	}
	.grid {
		width: 100%;
		display: grid;
		grid-template-columns: repeat(var(--cols), 1fr);
		padding: 0 calc(100% / var(--cols));
		.line {
			width: 100%;
			aspect-ratio: 1;
			position: relative;
			border-left: 1px dotted var(--outline-thin);
			border-top: 1px dotted var(--outline-thin);
			&.last-col {
				border-right:1px dotted var(--outline-thin);
                width: calc(100% + 1px);
			}
		}
	}

	.lined {
		display: grid;
		grid-auto-flow: column;
		grid-template-columns: repeat(var(--cols), 1fr);
		grid-template-rows: repeat(var(--lines), 1fr);
		flex: 1;
		width: 100%;
		font-weight: var(--font-weight-light);
		height: 100%;
		padding: 0 0 calc(100% / var(--lines));
		gap: 0 32px;
		.line {
			color: var(--text);
			border-bottom: 1px dotted var(--outline-thin);
			display: flex;
			align-items: end;
			font-size: 0.75em;
			align-items: center;
			&.todo {
				font-size: 1.05em;
				line-height: 24px;
			}
		}
	}
</style>
