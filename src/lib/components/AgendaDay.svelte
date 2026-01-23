<script lang="ts">
	let {
		twentyFourHourFormat = false,
    } = $props();
</script>

<div class="day" class:twenty-four-hour-format={twentyFourHourFormat} >
	{#each new Array(24) as _, i (i)}
		<div class="hour-label">
			{#if twentyFourHourFormat}
				{i}
			{:else}
				{#if i !== 24}
					{i === 12 ? 12 : i % 12}
					<small>{i < 12 ? 'AM' : 'PM'}</small>
				{/if}
			{/if}
		</div>
	{/each}
	{#each new Array(24) as _, i (i)}
		<div class="hour"></div>
	{/each}
</div>

<style lang="scss">
	.day {
		display: grid;
		grid-template-columns: 80px 1fr;
		&.twenty-four-hour-format {
			grid-template-columns: 64px 1fr;
		}
		grid-template-rows: repeat(24, 1fr);
		width: 100%;
		height: 100%;
		justify-items: stretch;
		align-items: stretch;
		grid-auto-flow: column;
		padding: 32px 32px 0 0;
	}
	.hour {
		border-top: 1px dotted var(--outline-thin);
	}
	.hour-label {
		text-align: center;
		grid-column: 1;
		font-weight: var(--font-weight-light);
		font-size: 0.7em;
		color: var(--text-low);
		margin-top: -16px;
		small {
			color: currentColor;
			font-size: 0.6em;
		}
	}
</style>
