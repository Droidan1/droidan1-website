# Droidan1 Website

Static portfolio website for Brian Howard, focused on operator-led systems and custom
software for multi-location retail. Independent mobile and web products are presented
as supporting evidence in the Product Lab.

- Website: https://www.droidan1.dev
- Email: brian@droidan1.dev
- GitHub: https://github.com/Droidan1

## Project structure

- `index.html` — page content and semantic structure
- `styles.css` — responsive layout and visual design
- `script.js` — mobile menu, case study tabs, image viewer and contact actions
- `assets/` — product screenshots, store backdrop and the local Geist font
- `DESIGN.md` — visual style, content rules and responsive behavior
- `vercel.json` — production cache headers
- `Brian-Howard-Media-Kit.pdf` — downloadable media kit
- `assets/media-kit/` — thumbnails and full-page previews for [the media kit](https://www.droidan1.dev/#media-kit)
- `droidan1-logo-clean-20260823.webp` — optimized header and footer logo
- `droidan1-social-preview-20261217.jpg` — social sharing image

## Local preview

The site uses static HTML, CSS and JavaScript. From the project directory, run

```sh
python3 -m http.server 8767 --bind 127.0.0.1
```

Then open http://127.0.0.1:8767.

## Updating the site

1. Follow [DESIGN.md](DESIGN.md) when changing layout, content or assets. Keep sample data labeled.
2. When `styles.css` or `script.js` changes, update its version query in `index.html`.
3. Keep replacement images optimized and give long-cached assets a new versioned filename.
4. Preview at desktop and phone sizes, including Safari. Test the navigation, case study tabs, image zoom, keyboard controls, contact links and PDF download.
5. Push a feature branch and review the Vercel preview deployment.

### Updating the media kit

When replacing the PDF, export each page as WebP at 612 × 792 and 1632 × 2112 pixels.
Use new filenames under `assets/media-kit/`. Update the links, thumbnails, PDF version
and file size in `#media-kit` and the two articles in `.kit-text` in `index.html`.
Check that both pages open, switch and zoom, and that only **Download PDF** requests the PDF.

## Deployment

Vercel deploys every branch as a preview. Merging a pull request into `main`
triggers the production deployment at https://www.droidan1.dev.
