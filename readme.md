# Sasanka Croos — Field Notes

A responsive, interactive personal portfolio built with plain HTML, CSS, and JavaScript. It has no build step or server-side dependencies and is ready for GitHub Pages.

## Preview locally

Open `index.html` in a browser. The CV link expects `Kesten_Sasanka_Croos_CRiSiSLab_CV.pdf` in the same folder.

## Publish with GitHub Pages

1. Push this repository to GitHub.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select your branch and `/ (root)` as the folder, then save.

GitHub Pages will publish the static files. Keep paths relative (as they are now) so the site works at both a project URL and a custom domain. The CV PDF is included in the repository and will be publicly downloadable when the site is public. If you prefer not to publish it, remove the PDF link from `index.html` before publishing.

The interactive XP, visited locations, and theme preference are stored in the visitor's browser using local storage. Google Fonts are optional; the site falls back to system sans-serif and monospace fonts if they cannot load.
