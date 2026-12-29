<svelte:head>
    <title>Luis González | Senior iOS &amp; Mobile Engineer</title>
    <meta
        name="description"
        content="Senior iOS and mobile engineer (Swift, SwiftUI, React Native/Expo) with nearly 6 years shipping production apps. Based in Nicaragua (CST). Available via Sofuer Artesanal."
    />
    <meta property="og:title" content="Luis González | Senior iOS & Mobile Engineer" />
    <meta
        property="og:description"
        content="Nearly 6 years shipping production iOS and mobile apps. App Store rescue sprints and capped async iOS/RN consulting via Sofuer Artesanal."
    />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://louis1001.dev/" />
</svelte:head>

<section class="card-wrap" aria-labelledby="home-name">
    <div class="hero">
        <div class="monogram" aria-hidden="true">LG</div>
        <p class="eyebrow">Senior iOS &amp; Mobile Engineer &middot; Nicaragua (CST)</p>
        <h1 id="home-name">Luis Gonz&aacute;lez</h1>
        <p class="lead">
            Nearly 6 years shipping production iOS and mobile applications across Swift, SwiftUI,
            UIKit, and React Native / Expo.
        </p>
        <p class="availability">
            Available for bounded App Store &amp; paywall rescue sprints and capped async iOS / RN
            consulting through <a href="https://sofuer.artesanal.dev">Sofuer Artesanal</a>.
        </p>

        <div class="actions">
            <a class="btn-primary" href="https://sofuer.artesanal.dev">
                Work with me &rarr; Sofuer Artesanal
            </a>
            <a class="btn-secondary" href="mailto:louis1001dev@gmail.com">
                louis1001dev@gmail.com
            </a>
            <span class="secondary-links">
                <a class="inline-link" href="/cv">Read CV</a>
                <span class="sep" aria-hidden="true">&middot;</span>
                <a class="inline-link" href="https://github.com/louis1001">GitHub</a>
            </span>
        </div>
    </div>

    <div class="pillars" aria-label="Core engineering focus">
        <article class="pillar">
            <h2>Native iOS Craft</h2>
            <p>Swift, SwiftUI, UIKit, SwiftData, CoreData, local-first storage, and clean modular architecture.</p>
        </article>
        <article class="pillar">
            <h2>App Store &amp; Paywalls</h2>
            <p>Apple review unblocks, StoreKit 2 and RevenueCat subscription flows, multi-locale ASO, and Fastlane release ops.</p>
        </article>
        <article class="pillar">
            <h2>Cross-Platform &amp; Overflow</h2>
            <p>React Native / Expo, WKWebView and Capacitor hybrid shells, and Supabase backends for lean teams and web studios.</p>
        </article>
    </div>
</section>

<style lang="sass">
.card-wrap
    width: 100%
    max-inline-size: 56rem
    margin-inline: auto
    padding: clamp(2.5rem, 1.5rem + 4vw, 4.75rem) 1.25rem 3.5rem
    flex: 1
    display: flex
    flex-direction: column
    justify-content: center
    gap: 2.75rem

.hero
    max-inline-size: 42rem

.monogram
    inline-size: 3.1rem
    block-size: 3.1rem
    margin-block-end: 1.35rem
    border-radius: 0.75rem
    border: 1px solid rgba(224, 142, 85, 0.45)
    background: rgba(224, 142, 85, 0.1)
    color: var(--ink-col)
    display: grid
    place-items: center
    font-family: 'Newsreader', Georgia, serif
    font-size: 1.25rem
    font-weight: 500
    letter-spacing: 0.04em

.eyebrow
    margin: 0 0 0.65rem
    padding: 0
    font-family: 'JetBrains Mono', ui-monospace, monospace
    font-size: 0.78rem
    letter-spacing: 0.1em
    text-transform: uppercase
    color: var(--main-col)

h1#home-name
    margin: 0 0 1rem
    text-align: left
    color: var(--ink-col)

.lead
    margin: 0 0 0.75rem
    padding: 0
    font-size: clamp(1.05rem, 0.95rem + 0.45vw, 1.22rem)
    color: var(--ink-col)
    line-height: 1.6

.availability
    margin: 0 0 1.75rem
    padding: 0
    font-size: 0.98rem
    color: var(--sub-heading-col)
    line-height: 1.6

.actions
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: 0.85rem 1.25rem

.btn-primary
    display: inline-flex
    align-items: center
    justify-content: center
    padding: 0.78rem 1.25rem
    border-radius: 0.5rem
    background: var(--main-col)
    color: #141312
    font-weight: 600
    font-size: 0.94rem
    text-decoration: none
    transition: background-color 140ms ease

.btn-primary:visited
    color: #141312

.btn-primary:hover,
.btn-primary:focus-visible
    background: #eb9d67
    text-decoration: none

.btn-secondary
    display: inline-flex
    align-items: center
    padding: 0.75rem 1.1rem
    border-radius: 0.5rem
    border: 1px solid var(--border-col)
    background: var(--surface-col)
    color: var(--ink-col)
    font-size: 0.92rem
    font-weight: 500
    text-decoration: none

.btn-secondary:visited
    color: var(--ink-col)

.btn-secondary:hover,
.btn-secondary:focus-visible
    border-color: rgba(224, 142, 85, 0.55)
    color: var(--main-col)
    text-decoration: none

.secondary-links
    display: inline-flex
    align-items: center
    gap: 0.7rem
    white-space: nowrap

.sep
    color: var(--h4-col)

.inline-link
    font-size: 0.94rem
    font-weight: 500
    color: var(--link-col)
    text-decoration: underline
    text-underline-offset: 0.28em

.pillars
    display: grid
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr))
    gap: 1rem
    padding-block-start: 2rem
    border-top: 1px solid rgba(245, 242, 236, 0.1)

.pillar
    padding: 1.15rem 1.2rem
    border-radius: 0.75rem
    background: var(--surface-col)
    border: 1px solid var(--border-col)

.pillar h2
    margin: 0 0 0.45rem
    font-size: 1.12rem
    color: var(--main-col)

.pillar p
    margin: 0
    padding: 0
    font-size: 0.9rem
    color: var(--sub-heading-col)
    line-height: 1.55
</style>
