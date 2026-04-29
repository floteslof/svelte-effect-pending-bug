import { browser } from '$app/environment';
import { getContext, setContext } from 'svelte';
import { MediaQuery, SvelteMap } from 'svelte/reactivity';

export type AsideCookies = {
    visible: string | undefined;
    spacing: string | undefined;
    activePanel: string | undefined;
};

const DEFAULT_SPACING = 300;

export class AsideHandler {
    visible = $state(false);
    #activePanelId: string | null = $state(null);
    #panels = new SvelteMap<string, any>();

    readonly panels = $derived(Array.from(this.#panels.values()));
    readonly activePanel = $derived(this.#activePanelId ? this.#panels.get(this.#activePanelId) : undefined);

    register(panel: any): void {
        this.#panels.set(panel.id, panel);
    }

    toggle(panelId: string | null = null): boolean {
        if (this.visible && (panelId === null || panelId === this.#activePanelId)) {
            this.visible = false;
            return this.visible;
        }

        if (panelId !== null && this.#panels.has(panelId)) {
            this.#activePanelId = panelId;
        }

        this.visible = true;

        return this.visible;
    }
}

const ASIDE_KEY = Symbol('ASIDE');

export function setAsideState() {
    return setContext(ASIDE_KEY, new AsideHandler());
}

export function getAsideState() {
    return getContext<AsideHandler>(ASIDE_KEY);
}
