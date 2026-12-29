# Mayumeii_ — artist website

A static website made with HTML, CSS and JavaScript, ready for GitHub Pages.

## Files
- `index.html`: homepage based on the supplied desktop mockup.
- `portfolio.html`: separate artwork gallery.
- `css/style.css`: colors, typography, layout and mobile adaptation.
- `js/config.js`: all social and contact links (currently blank).
- `assets/images/`: place your own images here.

## Add your links
Open `js/config.js` and replace the empty strings:

```js
const MAYUMEII_LINKS = {
  instagram: "https://www.instagram.com/yourusername/",
  youtube: "https://www.youtube.com/@yourchannel",
  artistree: "https://artistree.io/yourusername",
  kofi: "https://ko-fi.com/yourusername",
  vgen: "https://vgen.co/yourusername",
  email: "mailto:you@example.com"
};
```

The links are intentionally blank in this first version. Empty links remain inactive until you fill them in.

## Add your images
Put your files in `assets/images/` using these names, or change the paths in the HTML:
- `profile.jpg` — profile photo
- `decoration.jpg` — top-right decorative artwork
- `portfolio-left.jpg` — left featured artwork
- `portfolio-right.jpg` — right featured artwork
- `work-01.jpg` through `work-06.jpg` — gallery images

JPG, PNG and WebP are fine; if you use another extension, update the corresponding `src` in the HTML.

## Publish with GitHub Pages
1. Create a repository on GitHub (for example, `mayumeii-portfolio`).
2. Upload the contents of this ZIP (the folders and files, not the ZIP itself).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.
6. GitHub will provide the published site URL after deployment.

## Customize the look
At the top of `css/style.css`, edit the CSS variables:
- `--purple`
- `--blue`
- `--pale-blue`
- `--ink`

The layout includes responsive rules for smaller screens. Once the separate mobile mockup is available, the mobile layout can be fine-tuned to match it more exactly.
