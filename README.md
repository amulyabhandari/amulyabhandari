# Amulya Bhandari — personal website

A fully static Data / AI Engineer portfolio hosted on GitHub Pages at https://amulyabhandari.com.np/.
HTML and CSS provide all content and navigation. A small local JavaScript file adds image-loading feedback, a page-wide animated data-letter background, heading decode effects, and an animation pause control. No application server, database, external API, package installation, or paid service is required.

## Edit and preview

- Update `index.html` for content and `assets/css/portfolio.css` for styling.
- Animation and image loading enhancements are in `assets/js/portfolio.js`.
- The supplied logo and original site photos are in `assets/img/`. WebP variants keep the complete photographs and reduce download sizes; original JPEGs remain as fallbacks.
- Photos retain their original proportions on desktop and mobile.
- The black and blue theme includes a canvas data-letter background and heading letter animations. Motion has a pause control, stops in background tabs, and honours reduced-motion preferences. Content remains usable without JavaScript.
- Keep `CNAME` unchanged to preserve the custom domain.
- Preview with `python3 -m http.server 8765`, then visit http://localhost:8765/.
- Push to `master` to trigger the existing GitHub Pages deployment.

## Restore an earlier version

- Original website: branch `backup/pre-redesign-2026-12-04`, commit `5901fe289b7a89a64b1999af5829162c5b106e08`.
- First redesign: branch `backup/before-refinements-2026-12-04`, commit `a1a349af113a221262e6bd6197946a5fdd662632`.

To undo a change while preserving history, run `git revert <change-commit>` and push to `master`. Alternatively, restore the affected files from a backup branch, commit, and push.

The original assets remain in the repository for compatibility and recovery; the current page loads only its own stylesheet, script, logo, and responsive photos.
