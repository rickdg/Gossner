# Gossner Construction Inc. Website

Static website for **Gossner Construction Inc.** — Excavation, Grading & Site Work in Sonoma County, California (`Lic #1153814` · `(707) 228-5858`).

## Files
- `index.html` — Main single-page website (SEO & Open Graph ready)
- `styles.css` — Responsive styles and scroll/menu/image animations
- `script.js` — Mobile menu, scroll-reveal, active nav, lightbox, and estimate form handler
- `404.html` — Custom 404 page
- `images/` — Brand logo and web-optimized Sonoma County project images

## Hosting Options (Zero Build Step Required)

Because this is a pure static HTML/CSS/JS site with relative asset paths, it runs directly on any web host with **no build command**:

### Option 1: GitHub Pages (Free, built right into this repo)
1. On GitHub, open **Settings → Pages** in `rickdg/Gossner`.
2. Under **Build and deployment → Source**, choose **GitHub Actions** (uses `.github/workflows/deploy.yml`) *or* **Deploy from a branch** → `main` / `/ (root)`.
3. Your live site will publish automatically at `https://rickdg.github.io/Gossner/` (or attach your custom domain under **Custom domain**).

### Option 2: Netlify / Cloudflare Pages / Vercel
1. Import the `rickdg/Gossner` GitHub repository.
2. Leave **Build command** blank and set **Publish / Output directory** to `.` (root).
3. Deploy — every `git push` to `main` updates the live site automatically.

### Option 3: Traditional Web Host (GoDaddy, Bluehost, SiteGround, cPanel, etc.)
Upload `index.html`, `404.html`, `styles.css`, `script.js`, `robots.txt`, and the `images/` folder directly into `public_html/`.

## Customization
Search `index.html` and `script.js` for `EDIT` to update the destination email address (`BUSINESS_EMAIL` in `script.js`) or swap in new job photos inside `images/`.
