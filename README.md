# Digital Survival Companion

A real-time emergency preparedness web app — live weather, alerts, an interactive
emergency-centers map, survival guides, smart tools, and offline (PWA) support.
It is a **100% static site** (HTML/CSS/JS), so it deploys to Vercel with **no build step
and no server**, which means no build errors.

## Files in this project

| File | Purpose |
|------|---------|
| `index.html` | The whole single-page app (5 horizontal pages) |
| `styles.css` | Base styles |
| `fx.css` | Visual enhancements + per-page backgrounds |
| `command.css` | Cinematic command-center layer (boot, HUD, globe, DEFCON, AI, simulator, widgets) |
| `script.js` | Core app logic (weather, alerts, map, guides, quiz, forms) |
| `fx.js` | Interactivity, map upgrades, real live-news feed, PWA registration |
| `command.js` | Cinematic engine: boot sequence, tactical globe, ambient audio, AI assistant, emergency simulator, command widgets |
| `manifest.json` | PWA manifest (makes the app installable) |
| `sw.js` | Service worker (offline support) |
| `favicon.svg` | App icon (no 404s in the console) |
| `robots.txt` | Search-engine crawl rules |
| `vercel.json` | Vercel config: clean URLs, caching + security headers |
| `.vercelignore` | Keeps the old backup out of the deploy |

All third-party calls are **HTTPS** and need **no API keys**:
- Weather: `api.open-meteo.com` (free, key-less)
- Map tiles: `tile.openstreetmap.org`
- Nearby centers: `overpass-api.de` (OpenStreetMap data)
- Fonts: `fonts.googleapis.com`
- Map library: `unpkg.com/leaflet`

> **Geolocation works once deployed.** Browsers only allow geolocation on
> `https://` (or `localhost`). On Vercel you get HTTPS automatically, so the
> "Locate Me", weather, and nearby-centers features all work. If you just
> double-click `index.html` locally, geolocation falls back to New Delhi — that
> is expected.

---

## Deploy to Vercel

### Option A — Drag & drop (easiest, no account setup beyond signup)
1. Go to <https://vercel.com/new>.
2. Choose **"Deploy"** → look for the option to upload, **or** install the CLI (Option B).
3. Zip-free drag-and-drop is available via the Vercel dashboard "Add New… → Project → Deploy a template / Import" flow; the most reliable no-Git path is the CLI below.

### Option B — Vercel CLI (recommended)
```bash
# 1. Install the CLI (once)
npm i -g vercel

# 2. From inside this folder
cd path/to/this/folder

# 3. Deploy (first run asks a few questions — accept defaults)
vercel

# 4. Promote to production
vercel --prod
```
When asked:
- **Set up and deploy?** → Yes
- **Which scope?** → your account
- **Link to existing project?** → No
- **Project name?** → e.g. `digital-survival-companion`
- **In which directory is your code located?** → `./`
- **Want to modify settings?** → No

Vercel auto-detects a static site. No framework, no build command, no output dir needed.

### Option C — GitHub + Vercel (best for ongoing updates)
1. Create a new GitHub repo and push these files:
   ```bash
   git init
   git add .
   git commit -m "Digital Survival Companion"
   git branch -M main
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```
2. Go to <https://vercel.com/new>, **Import** the repo.
3. Framework Preset: **Other**. Build Command: *(leave empty)*. Output Directory: *(leave empty / `./`)*.
4. Click **Deploy**. Every future `git push` redeploys automatically.

---

## After deploying — quick checks
- Open the live URL. Allow location when prompted → map + weather populate.
- Open DevTools → **Application → Service Workers**: `sw.js` should be "activated".
- Open DevTools → **Application → Manifest**: install prompt should be available.
- Lighthouse → it should pass PWA + best-practices basics.

## Updating the site later
Change a file, then bump `CACHE_VERSION` in `sw.js` (e.g. `dsc-v1` → `dsc-v2`)
so returning visitors get the new version, and redeploy.

## Local preview with HTTPS-like behavior
```bash
npx serve .        # then open the printed http://localhost:3000
# (localhost is treated as a secure context, so geolocation + the SW work)
```
