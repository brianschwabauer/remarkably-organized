<script lang="ts">
	import { intersect, type PlannerSettings, type Quarter } from '$lib';
	import Page from '$lib/components/Page.svelte';
	import SideNav from './SideNav.svelte';
	import TopNav from './TopNav.svelte';

	import { _ } from 'svelte-i18n';
	const pageLabel = $_('page.long');

	let { quarter = {} as Quarter, settings = {} as PlannerSettings } = $props();
</script>

<article id={quarter.id} use:intersect={{ rootMargin: '1000px 0px 1000px 0px' }}>
	<SideNav {settings} tabs="quarters" timeframe={quarter}></SideNav>
	<TopNav {settings} timeframe={quarter} />
	<Page {settings} display="calendar-quarter" timeframe={quarter} />
</article>

{#if settings.quarterPage.notePagesAmount > 0}
	{#each new Array(settings.quarterPage.notePagesAmount) as _, i}
		<article
			id="{quarter.id}-pg{i + 2}"
			use:intersect={{ rootMargin: '1000px 0px 1000px 0px' }}>
			<SideNav {settings} tabs="quarters" timeframe={quarter} />
			<TopNav
				{settings}
				timeframe={quarter}
				breadcrumbs={[{ href: `#${quarter.id}-pg${i + 2}`, name: `${pageLabel} ${i + 2}` }]} />
			<Page
				display={settings.quarterPage.notePagesTemplate}
				{settings}
				timeframe={quarter} />
		</article>
	{/each}
{/if}

<style lang="scss">
	article {
		display: flex;
		align-items: center;
		flex-direction: column;
		padding-left: var(--sidenav-width);
		padding-top: var(--topnav-height);
	}
	:global(main.side-nav-right) article {
		padding-right: var(--sidenav-width);
		padding-left: 0;
	}
</style>
