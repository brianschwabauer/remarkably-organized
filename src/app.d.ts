import 'unplugin-icons/types/svelte';
import type { Localize } from 'svelte-i18n';
// See https://kit.svelte.dev/docs/types#app
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
	
	// Declare the global $_ variable for svelte-i18n
	const $_: Localize;
}

export {};
