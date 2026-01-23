<script lang="ts">
	import { formatToString, getFirstDayOfWeek, type Timeframe } from '$lib';
	import Grid from './Grid.svelte';
	import type { PageTemplate } from '../state/collection';

	let {
		timeframe = {} as Timeframe,
		startWeekOnSunday = false,
		showNotes = false,
		agendaStart = 0,
		agendaEnd = 24,
		twentyFourHourFormat = false,
		noteTemplate = 'dotted' as PageTemplate,
	} = $props();

	const weekStart = $derived(
		new Date(getFirstDayOfWeek(timeframe.start, startWeekOnSunday)),
	);
</script>

<div
	class="week"
	class:with-notes={showNotes}
	class:twenty-four-hour-format={twentyFourHourFormat}
	style="--rows: {agendaEnd - agendaStart};">
	<div class="hour-label"></div>
	{#each Array.from({ length: agendaEnd - agendaStart + 1 }, (_, i) => i + agendaStart) as i (i)}
		<div class="hour-label">
			{#if twentyFourHourFormat}
				{i}
			{:else if i !== 24}
				{i === 12 ? 12 : i % 12}
				<small>{i < 12 ? 'AM' : 'PM'}</small>
			{/if}
		</div>
	{/each}
	{#each new Array(7) as _, i (i)}
		{@const date = new Date(weekStart.getTime() + i * 86400000)}
		{#if timeframe.weekStart}
			<a
				class="day"
				href="#{date.getUTCFullYear()}-{date.getUTCMonth() + 1}-{date.getUTCDate()}">
				{date.toLocaleString('default', { weekday: 'short', timeZone: 'UTC' })}
				{@html formatToString(date.getUTCDate(), { type: 'ordinal', html: true })}
			</a>
		{:else}
			<div class="day">
				{date.toLocaleString('default', { weekday: 'short', timeZone: 'UTC' })}
			</div>
		{/if}
		{#each Array.from({ length: agendaEnd - agendaStart }, (_, i) => i + agendaStart) as i (i)}
			<div
				class="hour"
				class:active={timeframe.month === date.getUTCMonth() + 1 &&
					timeframe.daySinceMonth === date.getUTCDate()}>
			</div>
		{/each}
	{/each}
</div>
{#if showNotes}
	<div class="notes">
		<Grid display={noteTemplate} />
	</div>
{/if}

<style lang="scss">
	.week {
		display: grid;
		grid-template-columns: 80px repeat(7, 1fr);
		&.twenty-four-hour-format {
			grid-template-columns: 64px repeat(7, 1fr);
		}
		grid-template-rows: 48px repeat(var(--rows), 1fr) 0px;
		width: 100%;
		height: 100%;
		justify-items: stretch;
		align-items: stretch;
		grid-auto-flow: column;
		padding: 0 32px 0 0;
		&.with-notes {
			height: 50%;
			padding: 0 32px 32px 0;
		}
	}
	.day {
		font-size: 0.9em;
		text-align: center;
		grid-row: 1 / span 1;
		font-weight: var(--font-weight-light);

		:global(.ordinal) {
			font-size: 0.75em;
			vertical-align: text-top;
		}
	}
	.hour {
		border-bottom: 1px dotted var(--outline-thin);
		border-left: 1px dotted var(--outline-thin);
		&.active {
			background-color: rgba(0, 0, 0, 0.04);
		}
	}
	.day ~ .day ~ .day ~ .day ~ .day ~ .day ~ .day ~ .hour {
		border-right: 1px dotted var(--outline-thin);
	}
	.day + .hour {
		border-top: 1px dotted var(--outline-thin);
	}
	.hour-label {
		text-align: center;
		grid-column: 1;
		font-weight: var(--font-weight-light);
		font-size: 0.7em;
		color: var(--text-low);
		margin-top: -9.6px;
		small {
			color: currentColor;
			font-size: 0.6em;
		}
	}
	.notes {
		text-align: center;
		width: 100%;
		height: 50%;
		padding: 0;
	}
</style>
