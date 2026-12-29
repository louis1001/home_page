<script lang="ts">
    import { page } from '$app/state';

    const isHome = $derived(page.url.pathname === '/');
</script>

<header class="site-header">
    <div class="header-inner">
        <a id="my-name" href="/" aria-current={isHome ? 'page' : undefined}>louis1001</a>
        <nav aria-label="Primary">
            <ul>
                <li>
                    <a href="https://sofuer.artesanal.dev">Services</a>
                </li>
                <li><a href="/cv">CV</a></li>
                <li><a href="https://github.com/louis1001">GitHub</a></li>
            </ul>
        </nav>
    </div>
</header>

<style lang='sass'>
.site-header
  position: sticky
  top: 0
  z-index: 50
  background: rgba(20, 19, 18, 0.86)
  backdrop-filter: blur(8px)
  border-bottom: 1px solid rgba(245, 242, 236, 0.12)

.header-inner
  max-inline-size: 56rem
  margin-inline: auto
  padding: 0.9rem 1.25rem
  display: flex
  justify-content: space-between
  align-items: center
  gap: 1rem

#my-name
  flex-shrink: 0
  white-space: nowrap
  font-family: 'JetBrains Mono', ui-monospace, monospace
  font-size: 0.98rem
  font-weight: 500
  color: var(--main-col)
  text-decoration: none

nav
  flex-shrink: 0

ul
  margin: 0
  padding: 0
  list-style: none
  display: flex
  align-items: center
  gap: clamp(0.85rem, 0.5rem + 1.5vw, 1.75rem)

ul a
  display: inline-block
  white-space: nowrap
  padding-block: 0.25rem
  font-size: 0.92rem
  font-weight: 500
  color: var(--ink-col)
  text-decoration: none

ul a:visited
  color: var(--ink-col)

ul a:hover,
ul a:focus-visible
  color: var(--main-col)
  text-decoration: underline
  text-underline-offset: 0.28em
</style>
