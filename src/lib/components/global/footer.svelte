<script lang="ts">
    let { seed = 4821, onRedraw }: { seed?: number; onRedraw?: () => void } = $props();
</script>

<footer class="site-footer">
    <div class="footer-inner">
        <div class="footer-left">
            <small>&copy; 2021-2026 Luis Gonz&aacute;lez</small>
            {#if onRedraw}
                <button type="button" class="seed-btn" onclick={onRedraw} title="Generate a new background sketch">
                    Seed #{seed} &middot; Redraw
                </button>
            {/if}
        </div>
        <nav class="footer-nav" aria-label="Footer">
            <a href="https://sofuer.artesanal.dev">Sofuer Artesanal</a>
            <a href="/demo">Demos</a>
            <a href="/interests">Interests</a>
        </nav>
    </div>
</footer>

<style lang='sass'>
.site-footer
    border-top: 1px solid rgba(245, 242, 236, 0.1)
    padding: 1.15rem 1.25rem
    color: var(--h4-col)

.footer-inner
    max-inline-size: 56rem
    margin-inline: auto
    display: flex
    flex-wrap: wrap
    align-items: center
    justify-content: space-between
    gap: 0.65rem 1.25rem
    font-size: 0.85rem

.footer-left
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: 0.5rem 1rem

.seed-btn
    padding: 0.18rem 0.55rem
    border-radius: 999px
    border: 1px solid rgba(245, 242, 236, 0.16)
    background: rgba(245, 242, 236, 0.04)
    color: var(--sub-heading-col)
    font-family: 'JetBrains Mono', ui-monospace, monospace
    font-size: 0.74rem
    cursor: pointer
    transition: border-color 140ms ease, color 140ms ease

.seed-btn:hover,
.seed-btn:focus-visible
    border-color: rgba(224, 142, 85, 0.6)
    color: var(--main-col)
    outline: none

.footer-nav
    display: flex
    flex-wrap: wrap
    gap: 0.9rem 1.2rem

.footer-nav a
    color: var(--sub-heading-col)
    text-decoration: none

.footer-nav a:visited
    color: var(--sub-heading-col)

.footer-nav a:hover,
.footer-nav a:focus-visible
    color: var(--main-col)
    text-decoration: underline
</style>
