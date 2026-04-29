<script lang="ts">
    import { fade } from 'svelte/transition';
    import { getAsideState } from './handler.svelte.ts';
    import AsidePanel from './aside-panel.svelte';

    const aside = getAsideState();

    aside.register({
        id: 'PANEL_1',
    });

    aside.register({
        id: 'PANEL_2',
    });
</script>

<aside>
    <div>
        <div>
            {#each aside.panels as panel (panel.id)}
                <button onclick={() => aside.toggle(panel.id)}>
                    <div>OPEN PANEL {panel.id}</div>

                    <div>-</div>
                    <div>Inside #each</div>
                    <div>aside.activePanel.id: {aside.activePanel?.id}</div>
                </button>
            {/each}

            <div>Outside #each</div>
            <div>aside.activePanel.id: {aside.activePanel?.id}</div>
        </div>
    </div>

    <div>
        <div>-</div>
        {#if aside.visible}
            <div
                in:fade={{
                    delay: 100,
                    duration: 250,
                }}
            >
                {#each aside.panels as panel (panel.id)}
                    <AsidePanel {panel} />
                {/each}
            </div>
        {/if}
    </div>
</aside>
