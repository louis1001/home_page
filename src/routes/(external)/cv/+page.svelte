<script lang="ts">
  const printCv = () => {
    window.print();
  };
</script>

<svelte:head>
  <title>Luis González | CV (Senior iOS &amp; Mobile Engineer)</title>
  <meta
    name="description"
    content="Curriculum Vitae of Luis González, Senior iOS and Mobile Engineer with nearly 6 years of production experience in Swift, SwiftUI, UIKit, React Native/Expo, and StoreKit 2."
  />
</svelte:head>

<div class="cv-shell">
  <nav class="cv-topbar" aria-label="CV navigation">
    <a class="back-link" href="/">&larr; louis1001.dev</a>
    <div class="topbar-actions">
      <a class="topbar-link" href="https://sofuer.artesanal.dev">Sofuer Artesanal</a>
      <button type="button" class="print-btn" onclick={printCv}>Print / Save PDF</button>
    </div>
  </nav>

  <article id="my-cv">
    <header class="cv-header">
      <div class="identity">
        <h1>Luis Gonz&aacute;lez</h1>
        <p class="role">Senior iOS &amp; Mobile Engineer</p>
      </div>

      <address class="contact-info">
        <p>Nicaragua (CST / UTC-6)</p>
        <p><a href="mailto:louis1001dev@gmail.com">louis1001dev@gmail.com</a></p>
        <p><a href="https://sofuer.artesanal.dev">https://sofuer.artesanal.dev</a></p>
        <p><a href="https://louis1001.dev">https://louis1001.dev</a></p>
        <p>
          <a href="https://github.com/louis1001">github.com/louis1001</a> &middot;
          <a href="https://linkedin.com/in/louis1001">linkedin.com/in/louis1001</a>
        </p>
      </address>
    </header>

    <main>
      <section class="summary" aria-labelledby="summary-heading">
        <h2 id="summary-heading" class="sr-only">Summary</h2>
        <p>
          Senior iOS and mobile engineer with nearly 6 years of production experience (since early
          2021) building native <code>Swift</code> / <code>SwiftUI</code> / <code>UIKit</code>
          applications, <code>React Native / Expo</code> products, and backend integrations.
          Experienced across local-first persistence, <code>StoreKit 2</code> and
          <code>RevenueCat</code> monetization, App Store release compliance, and remote agile
          delivery in US Central Time.
        </p>
      </section>

      <section aria-labelledby="experience-heading">
        <h2 id="experience-heading">Experience</h2>

        <div class="experience-item">
          <div class="item-head">
            <h3>Founder &amp; Senior Mobile Engineer, Sofuer Artesanal</h3>
            <span class="timespan">Independent Apps &amp; Consulting</span>
          </div>
          <p>
            Design, build, and ship independent iOS applications on the App Store, including
            <a href="https://apps.apple.com/app/id6444682940"><strong>Hangul Practice</strong></a>
            (native SwiftUI / SwiftData across 6 locales),
            <a href="https://apps.apple.com/app/id6852180556"><strong>Thai Script Practice</strong></a>
            (native SwiftUI), and
            <a href="https://apps.apple.com/app/id6759926815"><strong>Cobrita</strong></a>
            (local-first React Native / Expo with SQLite). Also partner directly with founders and
            small web studios on App Store rejection unblocks, StoreKit 2 / RevenueCat paywall
            integrations, hybrid native shells, and release automation.
          </p>
          <p class="stack">
            <strong>Stack:</strong>
            <code>Swift</code>, <code>SwiftUI</code>, <code>SwiftData</code>,
            <code>StoreKit 2</code>, <code>RevenueCat</code>, <code>React Native / Expo</code>,
            <code>Capacitor / WKWebView</code>, <code>Supabase</code>, <code>Fastlane</code>,
            <code>App Store Connect</code>
          </p>
        </div>

        <div class="experience-item">
          <div class="item-head">
            <h3>Senior iOS Engineer, Remote Engineering Consulting</h3>
            <span class="timespan">July 2024 - Present</span>
          </div>
          <p>
            Full-cycle iOS feature development, architecture maintenance, and release quality for
            large-scale consumer mobile applications within distributed Scrum teams. Collaborate
            directly with product, design, QA, and backend engineers across US timezones.
          </p>
          <p class="stack">
            <strong>Stack:</strong>
            <code>Swift</code>, <code>SwiftUI</code>, <code>UIKit</code>,
            <code>Swift Concurrency</code>, <code>REST APIs</code>, <code>Git</code>,
            <code>CI/CD</code>
          </p>
        </div>

        <div class="experience-item">
          <div class="item-head">
            <h3>Regxi (Client: InnoTest), iOS &amp; Backend Developer</h3>
            <span class="timespan">February 2021 - July 2024</span>
          </div>
          <p>
            Developed and maintained production iOS exam-preparation applications used by tens of
            thousands of candidates for Spanish public-sector exams (Oposiciones), alongside
            supporting REST API backend services and offline-capable CoreData persistence.
          </p>
          <p class="stack">
            <strong>Stack:</strong>
            <code>UIKit</code>, <code>SwiftUI</code>, <code>CoreData</code>,
            <code>PHP</code>, <code>Laravel</code>, <code>MySQL</code>,
            <code>Firebase</code>, <code>CocoaPods</code>, <code>Swift Package Manager</code>
          </p>
        </div>

        <div class="experience-item">
          <div class="item-head">
            <h3>Freelance Web Developer</h3>
            <span class="timespan">January 2019 - February 2021</span>
          </div>
          <p>
            Delivered responsive web applications, internal company tools, and client landing pages
            (including eHarvestHub) directly from design specs using semantic HTML, CSS, JavaScript,
            and Vue.js.
          </p>
          <p class="stack">
            <strong>Stack:</strong>
            <code>JavaScript</code>, <code>Vue.js</code>, <code>HTML</code>, <code>CSS</code>
          </p>
        </div>
      </section>

      <section aria-labelledby="skills-heading">
        <h2 id="skills-heading">Skills</h2>
        <div class="skills-grid">
          <p>
            <strong>Languages:</strong> <code>Swift</code>, <code>TypeScript</code>,
            <code>JavaScript</code>, <code>PHP</code>, <code>Objective-C</code>, <code>C++</code>
          </p>
          <p>
            <strong>Mobile &amp; Monetization:</strong> <code>SwiftUI</code>, <code>UIKit</code>,
            <code>SwiftData</code>, <code>CoreData</code>, <code>StoreKit 2</code>,
            <code>RevenueCat</code>, <code>React Native</code>, <code>Expo</code>,
            <code>Capacitor</code>
          </p>
          <p>
            <strong>Backend &amp; Tooling:</strong> <code>Supabase</code>, <code>Laravel</code>,
            <code>SQLite</code>, <code>Firebase</code>, <code>Xcode / Instruments</code>,
            <code>Fastlane</code>, <code>GitHub Actions</code>, <code>Figma</code>
          </p>
          <p>
            <strong>Spoken Languages:</strong> English (Fluent), Spanish (Native), French
            (Intermediate)
          </p>
        </div>
      </section>

      <section aria-labelledby="education-heading">
        <h2 id="education-heading">Education</h2>
        <div class="education-item">
          <div class="item-head">
            <h3>Universidad Nacional de Ingenier&iacute;a (UNI)</h3>
            <span class="timespan">Estel&iacute;, Nicaragua</span>
          </div>
          <p>Computer Systems Engineering</p>
        </div>
      </section>
    </main>
  </article>
</div>

<style lang="scss">
  :global(body) {
    margin: 0;
    background: #faf7f2;
    color: #1c1917;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  .cv-shell {
    min-block-size: 100dvh;
    padding-block-end: 4rem;
  }

  .cv-topbar {
    max-inline-size: 52rem;
    margin-inline: auto;
    padding: 1rem 1.25rem;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem 1rem;
    border-bottom: 1px solid #e2d8c8;
  }

  .back-link,
  .topbar-link {
    font-size: 0.9rem;
    font-weight: 500;
    color: #7c2d2d;
    text-decoration: none;
  }

  .back-link:hover,
  .back-link:focus-visible,
  .topbar-link:hover,
  .topbar-link:focus-visible {
    text-decoration: underline;
    text-underline-offset: 0.25em;
  }

  .topbar-actions {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .print-btn {
    padding: 0.48rem 0.95rem;
    border: 1px solid #7c2d2d;
    border-radius: 0.45rem;
    background: #7c2d2d;
    color: #faf7f2;
    font: inherit;
    font-size: 0.86rem;
    font-weight: 500;
    cursor: pointer;
  }

  .print-btn:hover,
  .print-btn:focus-visible {
    background: #632222;
  }

  #my-cv {
    max-inline-size: 52rem;
    margin-inline: auto;
    padding: 2.25rem 1.25rem 0;
  }

  .cv-header {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-start;
    gap: 1rem 2rem;
    padding-block-end: 1.35rem;
    border-bottom: 2px solid #7c2d2d;
  }

  h1 {
    margin: 0;
    font-family: 'Newsreader', Georgia, serif;
    font-size: clamp(2rem, 1.5rem + 2vw, 2.75rem);
    font-weight: 500;
    line-height: 1.1;
    color: #7c2d2d;
  }

  .role {
    margin: 0.35rem 0 0;
    font-size: 1.05rem;
    font-weight: 500;
    color: #57534e;
  }

  .contact-info {
    font-style: normal;
    font-size: 0.9rem;
    color: #57534e;
    text-align: right;
  }

  .contact-info p {
    margin: 0.15rem 0;
  }

  .contact-info a {
    color: #7c2d2d;
    text-decoration: none;
  }

  .contact-info a:hover,
  .contact-info a:focus-visible {
    text-decoration: underline;
  }

  section {
    margin-block: 1.85rem;
  }

  .summary p {
    margin: 0;
    font-size: 1rem;
    color: #1c1917;
  }

  h2 {
    margin: 0 0 1rem;
    font-family: 'JetBrains Mono', ui-monospace, monospace;
    font-size: 0.85rem;
    font-weight: 500;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #7c2d2d;
    border-bottom: 1px solid #e2d8c8;
    padding-block-end: 0.4rem;
  }

  .experience-item {
    margin-block-end: 1.45rem;
  }

  .experience-item:last-child {
    margin-block-end: 0;
  }

  .item-head {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: baseline;
    gap: 0.25rem 1rem;
    margin-block-end: 0.4rem;
  }

  h3 {
    margin: 0;
    font-family: 'Newsreader', Georgia, serif;
    font-size: 1.2rem;
    font-weight: 500;
    color: #1c1917;
  }

  .timespan {
    font-family: 'JetBrains Mono', ui-monospace, monospace;
    font-size: 0.8rem;
    color: #57534e;
  }

  p {
    margin: 0.4rem 0;
    font-size: 0.95rem;
    color: #292524;
  }

  .stack {
    font-size: 0.88rem;
    color: #57534e;
  }

  code {
    padding: 0.08rem 0.35rem;
    border-radius: 0.3rem;
    background: #f2ece1;
    color: #7c2d2d;
    font-family: 'JetBrains Mono', ui-monospace, monospace;
    font-size: 0.84em;
    white-space: nowrap;
  }

  .skills-grid {
    display: grid;
    gap: 0.45rem;
  }

  .skills-grid p {
    margin: 0;
  }

  @media (max-width: 640px) {
    .contact-info {
      text-align: left;
    }
  }

  @media print {
    :global(body) {
      background: #ffffff;
    }

    .cv-topbar {
      display: none;
    }

    .cv-shell {
      padding: 0;
    }

    #my-cv {
      max-inline-size: none;
      padding: 0.2in 0.25in;
    }

    h1 {
      font-size: 22pt;
    }

    p,
    .summary p {
      font-size: 9.5pt;
      line-height: 1.45;
    }

    section {
      margin-block: 1rem;
    }

    .experience-item {
      margin-block-end: 0.85rem;
      break-inside: avoid;
    }
  }
</style>
