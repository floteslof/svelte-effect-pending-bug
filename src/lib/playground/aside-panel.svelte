<script lang="ts">
    import { fade } from 'svelte/transition';
    import Panel2 from './panel-2.svelte';
    import Panel1 from './panel-1.svelte';
    import { getAsideState } from './handler.svelte';

    type Props = { panel: any };
    let { panel }: Props = $props();

    const aside = getAsideState();
</script>

<!--
    Hybrid rendering:
    - Builtin panels: render components directly based on panel ID
    - Portal panels: render a portal target (content portals from source)
-->
<svelte:boundary>
    {#if aside.activePanel?.id === panel.id}
        <div in:fade={{ duration: 250 }}>
            {#if panel.id === 'PANEL_1'}
                <Panel1 />
            {:else if panel.id === 'PANEL_2'}
                <Panel2 />
            {/if}
        </div>
    {/if}

    {#if $effect.pending()}
        <div>Loading ...</div>
    {/if}

    {#snippet pending()}
        <div>Loading ...</div>
    {/snippet}

    {#snippet failed()}
        <div>Something went wrong.</div>
    {/snippet}
</svelte:boundary>
