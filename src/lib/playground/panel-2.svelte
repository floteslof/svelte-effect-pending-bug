<script lang="ts">
    const timeout = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

    const test = $derived(await timeout(1000));
</script>

<div>PANEL 2 Loaded</div>
{test}
