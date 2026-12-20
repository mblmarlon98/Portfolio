# Portfolio frontend, SEO and STEWART review

Review date: 20 December 2026. Scope: `mblmarlon98/Portfolio` only.

## Repository and production boundary

- Source: `/Users/marlonberdefy/Desktop/Projects/BerdefyMarlon.com/2024/mbl.com`, origin `https://github.com/mblmarlon98/Portfolio.git`.
- Review worktree: `/Users/marlonberdefy/Documents/Codex/portfolio-stewart-review`, branch `review/portfolio-stewart-seo`, based on `55e8878e10484a58fab61583b7794a3c8592316b` (verified remote main HEAD).
- Original checkout has pre-existing modifications to package.json, Home.tsx, yarn.lock and an untracked CapabilitiesLab directory. These were left in place. The nearby Vue `mbl-portfolio` repository is not this live React site.
- Live root was HTTP 200, with `main.1487fa01.js` and `main.7f995705.css`, a CRA placeholder description and no canonical/social metadata. Direct requests for About, web/game portfolio and project routes returned blank HTTP 404 HTML.
- `https://www.mblmarlon.com/` redirects 301 to the apex HTTPS domain. `http://mblmarlon.com/` currently returns 200, rather than redirecting to HTTPS.
- Pages API reports `build_type: legacy`, source `gh-pages:/`, custom domain `mblmarlon.com`, `https_enforced: false`. Latest legacy Pages build reports commit `2092e25c386c5c2d2b97a1717f5feb90711a0809`; that branch's HTML names `main.a64d3c76.js`, which differs from the live response.
- Latest successful Actions deployment: [run 25811678375](https://github.com/mblmarlon98/Portfolio/actions/runs/25811678375), source SHA `55e8878`. This is evidence of mixed legacy/Actions deployment configuration, not proof that the legacy branch artifact matches the current served bundle. Resolve deployment ownership and HTTPS enforcement before a production rollout.
- No production settings, main branch or gh-pages branch were changed by this review. PRs now run validation only; the deployment job requires a non-PR event on main/master.

## Implemented corrections

- Generate real HTML for 12 supported routes, plus a noindex 404. Each page contains its rendered content, unique title/description, canonical, Open Graph and Twitter metadata. Canonicals use the apex HTTPS domain and directory trailing slash. Sitemap and robots.txt are generated from the same route data. Direct links and reloads no longer depend on a SPA fallback. React hydrates that HTML instead of discarding it when interactivity attaches.
- Add `/my-portfolio/game/projects/stewart/`, linked from Home, Game Portfolio and Game Projects. Copy describes the solo UOW Malaysia Bachelor of Game Development FYP, the goofy first-person cabin-service simulator, AI-assisted workflows and the FYP1 research question. The separate AI Game Studio is accurately described as a workflow/automation visualisation. No graduation claim, final results, public executable/thesis, invented metrics or unverified animation/playthrough claim.
- Keep the existing Oswald/handwritten typography, monochrome homepage, page-turn book and game-inventory visual language.
- Remove automatic homepage scroll jumps and long headline/CTA delays. Reveal content without requiring a scroll event. Respect reduced motion in CSS and pointer parallax. Use stable viewport units and allow content to grow on small/short screens.
- Prevent the mobile portfolio switcher from covering the main navigation. Add named logo/footer links, a main landmark and skip link, visible focus, meaningful heading hierarchy and practical touch targets.
- Scope carousel arrow keys to the carousel; remove its document-wide Enter/Space interception. Use real buttons for arrows/dots and screenshots. Hide offscreen carousel links from keyboard focus. Book pages retain their desktop turn effect; only the currently visible text page accepts focus, and phones display one page.
- Keep game-project links visible to touch and keyboard. Closed disclosures remove their contents from focus order. Fix low-contrast page backgrounds and footer labels.
- Load browser game engines only after Start demo. Stop demo unmounts the iframe. Scale the game viewport to available width; unsupported fullscreen has a visible fallback. Planet Civilisation has no shipped browser build, so its broken iframe was removed.
- Remove the portfolio-wide game runtime script. Replace 26 already-public oversized images with WebP copies (45,250,060 source bytes to 2,013,698 derived bytes across those files). Original assets remain. This is an asset-size comparison, not a measured total page-load improvement or field performance score.
- Make React 18 dependencies explicit, repair the npm lockfile relationship, and validate production HTML in CI. The legacy CRA tooling remains; a framework migration is outside this review.

## Verification

- Clean `npm ci --ignore-scripts --no-audit --no-fund`, TypeScript, unit regressions, production build and static-output checks were run locally. All passed. Two unit tests passed; the older Testing Library emits an act deprecation warning. The clean production compile has no application lint/type errors.
- Static verifier checks 12 routes: readable main content, one h1, unique title, one description, canonical/social consistency, every referenced local image, no eager game iframe, sitemap/robots and noindex 404. It also checks the STEWART page contains no ZIP/executable/PDF link.
- Chromium responsive checks: 320, 390, 768, 820, 1024 and 1440 CSS pixels on Home, STEWART, Web Portfolio and Game Portfolio. No document-width overflow; one h1; zero running CSS animations under reduced motion. Mobile navigation bounding boxes no longer overlap. Baseline live checks also covered 375px. Home, Web Portfolio and STEWART also passed overflow/heading checks at 844×390 landscape, 1024×768 and 768×1024.
- React hydration passed on all 12 routes without page errors. Initial Tab reaches Skip to content; Enter moves focus to the main landmark.
- Keyboard: Enter on the carousel Next button moves to In Too Deep; Enter on About Me navigates to About instead of opening a game. Space turns the book from PartyPass to Lorberg, selects screenshots and activates disclosure buttons.
- Touch emulation: Next project and the STEWART feature link work at 390×844 with a coarse pointer. Direct STEWART navigation and refresh retain the page title. With JavaScript disabled, the STEWART URL returns HTTP 200 with readable case-study text and its own canonical/social metadata.
- Browser-demo smoke test: Pong starts a 640×480 canvas after Start demo and removes its iframe after Stop demo. This is not a full gameplay test.
- Final axe-core WCAG 2 A/AA and WCAG 2.1 AA scan: 12 routes × 390px/820px (24 cases), zero reported violations, zero document overflow, zero running reduced-motion CSS animations and zero page errors. Normal-motion homepage entrance and tablet page-turn completed successfully. An automated scan is not a complete accessibility certification. Screenshots are saved in `/Users/marlonberdefy/Documents/Codex/portfolio-stewart-evidence/`.

## Outstanding / deliberately unverified

- No approved STEWART image path was supplied or verified. The case study is text-led; no new game media, thesis figures, assessment ZIP, raw logs or mentorship material were copied. Approved screenshots are the remaining content input for an illustrated case study.
- No physical iPhone/iPad/Android test, Safari/WebKit or Firefox run, screen-reader session, production Core Web Vitals measurement, Search Console/indexing confirmation, social-network cache refresh, external project availability audit or full game playthrough. Chromium touch emulation is not a physical-device test.
- Production deployment, live post-deploy deep-link responses, HTTPS enforcement and resolution of legacy-vs-Actions Pages ownership are held for review. The local static server proves the build's files and routing, not that those fixes are already live.
