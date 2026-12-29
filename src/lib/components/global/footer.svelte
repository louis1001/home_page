<footer class="site-footer">
    <div class="footer-inner">
        <small>&copy; 2021-2026 Luis Gonz&aacute;lez</small>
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
