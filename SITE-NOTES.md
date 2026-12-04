# Amulya Bhandari — personal website

A fully static Data / AI Engineer portfolio hosted on GitHub Pages at https://amulyabhandari.com.np/.
HTML and CSS provide all content and navigation. A small local JavaScript file adds image-loading feedback, a page-wide animated data-letter background, heading decode effects, and an animation pause control. No application server, database, external API, package installation, or paid service is required.

## Edit and preview

- A short, skippable Namaste welcome uses a compact six-frame Nepali-boy sprite: drum taps, a Namaste bow, then the website. The only visible intro text is Namaste and Skip. It automatically closes after 3.2 seconds, appears once per tab session on home-page entry, and is skipped for section deep links or reduced-motion preferences. It never waits for network requests.
- Update `index.html` for content and `assets/css/portfolio.css` for styling.
- Animation and image loading enhancements are in `assets/js/portfolio.js`.
- The personal visual treatment includes floating photo layers, blue orbital rings, pointer-based depth, hover lighting, section entrances, scroll progress and active navigation. The original photo proportions are preserved. Motion controls pause all decorative effects.
- The supplied logo and original site photos are in `assets/img/`. WebP variants keep the complete photographs and reduce download sizes; original JPEGs remain as fallbacks.
- Photos retain their original proportions on desktop and mobile.
- The black and blue theme includes a canvas data-letter background and heading letter animations. Motion has a pause control, stops in background tabs, and honours reduced-motion preferences. Content remains usable without JavaScript.
- Keep `CNAME` unchanged to preserve the custom domain.
- Preview with `python3 -m http.server 8765`, then visit http://localhost:8765/.
- Push to `master` to trigger the existing GitHub Pages deployment.

## Restore an earlier version

- Before welcome intro: branch `backup/before-welcome-2026-12-04`, commit `66d8f74021d062d06c8df926f08dec52e4114d11`.
- Original website: branch `backup/pre-redesign-2026-12-04`, commit `5901fe289b7a89a64b1999af5829162c5b106e08`.
- Dark data-letter version before motion polish: branch `backup/before-motion-polish-2026-12-04`, commit `88d77f0e57af46b8a91bcef8a9c9d4906d9495e1`.
- First redesign: branch `backup/before-refinements-2026-12-04`, commit `a1a349af113a221262e6bd6197946a5fdd662632`.

To remove the welcome entirely, restore from `origin/backup/before-welcome-2026-12-04`, commit, and push.

To undo a change while preserving history, run `git revert <change-commit>` and push to `master`. Alternatively, restore the affected files from a backup branch, commit, and push.

The original assets remain in the repository for compatibility and recovery; the current page loads only its own stylesheet, script, logo, and responsive photos.
