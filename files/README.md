# Madhursmriti — Portfolio Site

A static portfolio site for poetry and essays. No build step, no dependencies — just HTML, CSS, and vanilla JS.

## Structure

```
index.html        — the whole page
css/style.css      — all styling
js/essays.js       — your Medium essays as data (edit this to add new posts)
js/main.js         — mobile nav + scroll animations
```

## Updating content

**To add a new essay:** open `js/essays.js` and add a new object to the `ESSAYS` array at the top:

```js
{
  title: "Your New Title",
  excerpt: "One sentence describing it.",
  date: "Jun 2026",
  url: "https://madhursmriti8.medium.com/your-post-slug"
}
```

It'll appear automatically — newest should go at the top of the array.

**To change the Amor Fati buy links:** search `index.html` for `<a href="#" class="btn btn-primary btn-light">` and replace `#` with your Amazon / Notion Press listing URL (there are two — one mid-page, one at the bottom of the arc section).

**To swap the cover art / bird illustration:** the line-art bird is hand-drawn as inline SVG paths in `index.html` (search for `bird-flight` and `hero-bird`) and reused in `css/style.css`. You can replace these with an actual image of your cover if you'd rather — just drop the image in `assets/` and swap the `<svg>` blocks for an `<img>` tag.

## Deploying

### Option A: GitHub Pages (free, simplest)
1. Create a new GitHub repo, e.g. `madhursmriti-portfolio`
2. Upload all files in this folder (keep the folder structure)
3. Go to repo Settings → Pages → set source to `main` branch, root folder
4. Your site will be live at `https://<your-username>.github.io/madhursmriti-portfolio/`

### Option B: Vercel (free, custom domain support)
1. Go to vercel.com, sign in with GitHub
2. Import this repo (or drag-and-drop the folder via their dashboard)
3. No build settings needed — it's a static site, deploy as-is
4. You'll get a `*.vercel.app` URL instantly, with the option to add a custom domain later

### Option C: Netlify (also free)
1. Go to netlify.com → "Add new site" → "Deploy manually"
2. Drag this whole folder into the upload zone
3. Done — live instantly

Any of these are genuinely free for a personal site like this. Vercel and Netlify also make it painless to connect a custom domain (like `madhursmriti.com`) later if you want one.

## Notes

- Fonts (Fraunces, Source Serif 4, Inter) load from Google Fonts via CDN — no local font files needed.
- The site is fully responsive and has a mobile nav drawer under 760px.
- Respects `prefers-reduced-motion` — the intro bird animation and scroll reveals are disabled for anyone with that OS setting on.
