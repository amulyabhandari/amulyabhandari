# Amulya Bhandari — personal website

A fully static HTML and CSS portfolio hosted on GitHub Pages at https://amulyabhandari.com.np/.
No JavaScript, framework, package installation, server application, database, API, or paid service is required.

## Edit and preview

- Update `index.html` for content and `assets/css/portfolio.css` for styling.
- The two photographs are existing site images, stored locally under `assets/img/`.
- Keep `CNAME` unchanged to preserve the custom domain.
- Preview with `python3 -m http.server 8765`, then visit http://localhost:8765/.
- Push to `master` to trigger the existing GitHub Pages deployment.

## Restore the previous website

A complete pre-redesign copy is preserved in branch `backup/pre-redesign-2026-12-04` at commit `5901fe289b7a89a64b1999af5829162c5b106e08`.
To undo the redesign while preserving history, run `git revert <redesign-commit>` and push to `master`.
Alternatively, restore the affected files from the backup branch, commit the restoration, and push.

The old site's assets remain in the repository for compatibility and recovery; the new page loads only its own stylesheet and two photographs.
