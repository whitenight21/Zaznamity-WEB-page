# Zaznamity — promotional website

A responsive, animated, static landing page for the Android app **Zaznamity – Finance Tracker**.
- Live at https://whitenight21.github.io/Zaznamity-WEB-page/

## Files

- `index.html` — page structure and Google Play links
- `styles.css` — dark purple/black theme, responsive layout and animations
- `script.js` — mobile navigation, scroll reveals, screenshot lightbox and subtle parallax
- `assets/` — reserved for local app images if you want to add them

The screenshots and app icon currently load from the public Google Play image CDN. An internet connection is required to display those images. If you prefer to host them yourself, download the images from your Play Console/listing, put them in `assets/`, and update the corresponding `src` and `data-full` paths in `index.html`.

## Run locally

Open `index.html` in a browser. For a local web server, run:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Publish with GitHub Pages

1. Sign in to GitHub and click **New repository**.
2. Name it `zaznamity-web-page` (GitHub repository names cannot contain spaces).
3. Choose **Public**, then create the repository.
4. Upload `index.html`, `styles.css`, `script.js`, and the `assets` folder to the repository root. Keep `index.html` at the root.
5. Open **Settings → Pages**.
6. Under **Build and deployment**, choose **Deploy from a branch**.
7. Select branch **main** and folder **/(root)**, then click **Save**.
8. Wait for GitHub Pages to publish. Your site URL will look like:
   `https://YOUR-GITHUB-USERNAME.github.io/zaznamity-web-page/`

## Update the content

- Google Play button URL is `https://play.google.com/store/apps/details?id=com.whitenight21.zaznamity&hl=en`.
- Screenshots are in the `screens-row` section of `index.html`.
- Feature descriptions are editable directly in `index.html`.
- Theme colors are defined inline throughout `styles.css`; the main background is `#100b18` and purple accent is around `#9b65e6`.

## Notes

The page is plain HTML/CSS/JavaScript and needs no build step, dependencies, backend or API key. The Play Store copy and data-safety summary reflect the public listing at the time this page was prepared; review them periodically for accuracy.
