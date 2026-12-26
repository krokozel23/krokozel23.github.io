# Cezar Bădiță — Engineering portfolio

A static, responsive website in English, German and Romanian. No npm, build step, backend, or external runtime dependencies.

## Preview
Open `index.html` in a browser. Or run `python -m http.server 8000` from this folder, then visit http://localhost:8000.

## Publish on GitHub Pages
1. Sign in to GitHub as `krokozel23`. Create a **public** repository named exactly `krokozel23.github.io`.
2. Unzip the website. Upload the **contents** of this folder (not the enclosing folder) to the repository root, including the `assets` directory. Commit to `main`.
3. Navigate to **Settings → Pages → Build and deployment → Source → Deploy from a branch**.
4. Choose `main` and `/ (root)`, then **Save**.
5. Wait for the deployment, then open https://krokozel23.github.io/.

See [GitHub's official quickstart](https://docs.github.com/en/pages/quickstart). The first deployment can take several minutes.

## Update the portfolio
- `content.js` contains translated strings and structured project data. Use `L("English", "Deutsch", "Română")` for translations.
- To add a personal portrait, upload `assets/portrait.jpg` and set `portrait: "assets/portrait.jpg"` near the top of `content.js`.
- Open editor.html locally to choose photos, then download photos.js. Replace the old photos.js in the same folder and refresh index.html. Publish the new photos.js to GitHub. Images are stored in that file and will be public. Project and award photos are independent. The rover photos also appear in the hero. Click an award photo in the dialog to enlarge it. The editor is optional and may stay off GitHub.
- For a CAD file, export a GLB, put it in `assets/`, and add `model: "assets/project.glb"` to the project object. A model download link will appear; an interactive 3D viewer can be added later. The seven concept renders were made specifically for this page. No original CAD models were supplied.
- Update the PDF by replacing `assets/Cezar-Alexandru_Badita_CV.pdf`.
- Edit `index.html` for fixed contact links and layout, `style.css` for visual styling, and `app.js` for interaction behaviour.
- Commit each change to `main`; Pages redeploys automatically.

## Before publishing
The site and downloadable CV contain your personal email, name, school and links. Review these for public release. The repository and PDF will be publicly accessible.
The German DSD II overall result is still marked pending. Verify certificate names and award wording against the original documents before using this as an official application portfolio. Review the conceptual rover illustrations before release.
