<script lang="ts">
  import Footer from "$lib/components/global/footer.svelte";
  import NavBar from "$lib/components/global/nav_bar.svelte";
  import GenerativeBg from "$lib/components/global/generative_bg.svelte";

  let seed = $state(4821);

  function redraw() {
    seed = Math.floor(1000 + Math.random() * 9000);
  }
</script>

<div class="site-shell">
    <GenerativeBg {seed} />
    <div class="content-layer">
        <NavBar />
        <main id="internal-layout">
            <slot></slot>
        </main>
        <Footer {seed} onRedraw={redraw} />
    </div>
</div>

<svelte:head>
    <style lang='sass'>
        @import '$lib/assets/styles/reset.scss'
        @import '$lib/assets/styles/basics.sass'
        @import '$lib/assets/styles/section.sass'
        @import '$lib/assets/styles/font_styles.sass'
    </style>
</svelte:head>

<style lang='sass'>
.site-shell
    position: relative
    min-height: 100dvh
    background: radial-gradient(circle at 18% 12%, rgba(217, 119, 54, 0.11), transparent 42%), radial-gradient(circle at 82% 88%, rgba(124, 45, 45, 0.14), transparent 45%), var(--background-col)

.content-layer
    position: relative
    z-index: 1
    min-height: 100dvh
    display: flex
    flex-direction: column

#internal-layout
    flex: 1
    display: flex
    flex-direction: column
</style>
