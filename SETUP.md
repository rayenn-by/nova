# NOVA — Awwwards-level Animated Site · Setup & Deploy

Next.js 14 (App Router) · GSAP + ScrollTrigger · Lenis · React Three Fiber · Tailwind CSS.

---

## 0. Prerequisites

- Node.js **18.18+** (Node 20 LTS recommended — the image script uses global `fetch`)
- npm (or pnpm/yarn)
- A Higgsfield account + API key (for the one-time image generation step)
- A Vercel account (for deploy)

---

## 1. Scaffold the project

If you are starting from scratch, generate the base app, then drop the files from
this repo on top of it:

```bash
npx create-next-app@14 awwwards-site \
  --js \
  --app \
  --tailwind \
  --eslint \
  --no-src-dir \
  --import-alias "@/*"

cd awwwards-site
```

> If you already have these project files, just `cd awwwards-site` and skip to step 2.
> Replace the generated `app/`, `tailwind.config.js`, and `postcss.config.js` with
> the ones provided here.

---

## 2. Install dependencies

```bash
# Animation + smooth scroll + 3D
npm install gsap lenis three @react-three/fiber @react-three/drei

# Build-time image generation (dev only)
npm install -D @modelcontextprotocol/sdk dotenv

# (already present from create-next-app, listed for completeness)
npm install -D tailwindcss postcss autoprefixer
```

Or simply install everything from the committed `package.json`:

```bash
npm install
```

---

## 3. Get a Higgsfield API key

1. Sign in at **https://higgsfield.ai**.
2. Open **Settings → API / Developer** and create an API key.
3. The MCP endpoint used by the generation script is **https://mcp.higgsfield.ai/mcp**.

Create your local env file:

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:

```bash
HIGGSFIELD_API_KEY=hf_xxxxxxxxxxxxxxxxxxxxxxxx
HIGGSFIELD_MCP_URL=https://mcp.higgsfield.ai/mcp
```

> `.env.local` is git-ignored. The key is used **only** at build time by the
> generation script — the deployed site makes **no** runtime API calls.

---

## 4. Generate the AI images (one time, local)

This calls the Higgsfield MCP with model `nano_banana_2` and writes 5 JPGs into
`public/ai/`:

```bash
node scripts/generate-images.js
```

Produces:

| File                 | Prompt                                                                       |
| -------------------- | ---------------------------------------------------------------------------- |
| `public/ai/hero.jpg`   | dark cinematic abstract landscape, neon blue particles, volumetric fog, 8k   |
| `public/ai/about.jpg`  | minimal dark studio interior, dramatic side lighting, moody architectural    |
| `public/ai/work.jpg`   | dark floating UI mockup in space, glowing edges, depth of field, cinematic   |
| `public/ai/stats.jpeg`  | dark abstract glowing geometric shapes, deep space, data visualization art  |
| `public/ai/footer.jpeg` | dark ink splash on black background, minimal editorial                      |

Commit the generated images so they ship as static assets:

```bash
git add public/ai/*.jpg
git commit -m "chore: add generated AI background images"
```

> The site renders fine before images exist (sections fall back to the dark
> `#0a0a0a` base), so you can run `npm run dev` first if you like.

---

## 5. Run locally

```bash
npm run dev      # http://localhost:3000
```

Production build check:

```bash
npm run build
npm run start
```

---

## 6. Deploy to Vercel

### Option A — CLI

```bash
npm install -g vercel

vercel          # first run links/creates the project (accept defaults)
vercel --prod   # promote to production
```

### Option B — Git + Dashboard

1. Push the repo to GitHub/GitLab/Bitbucket.
2. On **https://vercel.com/new**, import the repository.
3. Framework preset: **Next.js** (auto-detected). No build config changes needed.
4. **Environment variables:** none required at runtime — the AI images are
   committed static assets. (Do **not** add `HIGGSFIELD_API_KEY` to Vercel; it is
   build-time/local only.)
5. Click **Deploy**.

---

## 7. Folder structure

```
awwwards-site/
├── app/
│   ├── components/
│   │   ├── AiBackground.jsx     # full-bleed AI image, mix-blend-mode: overlay
│   │   ├── CustomCursor.jsx     # lagging circle cursor (GSAP quickTo)
│   │   ├── Header.jsx           # fixed nav, mix-blend-difference
│   │   ├── MagneticButton.jsx   # magnetic hover (GSAP)
│   │   ├── Marquee.jsx          # infinite ticker
│   │   ├── Parallax.jsx         # scroll parallax layer
│   │   ├── Preloader.jsx        # count-up + progress bar + clip-path reveal
│   │   ├── Reveal.jsx           # clip-path scroll reveal
│   │   ├── Scene.jsx            # React Three Fiber blob + particles
│   │   ├── SmoothScroll.jsx     # Lenis ↔ GSAP ScrollTrigger sync
│   │   └── TextReveal.jsx       # word-by-word scroll reveal
│   ├── sections/
│   │   ├── Hero.jsx             # AI bg + 3D + headline + magnetic CTA
│   │   ├── About.jsx            # marquee + clip-path image reveal
│   │   ├── Work.jsx             # pinned horizontal scroll carousel
│   │   ├── Stats.jsx            # count-up stats + AI bg
│   │   ├── Contact.jsx          # minimal contact
│   │   └── Footer.jsx           # oversized text reveal
│   ├── globals.css             # theme, cursor, marquee, reveal styles
│   ├── layout.jsx              # fonts + providers (Preloader/Cursor/Lenis)
│   └── page.jsx                # section composition
├── public/
│   └── ai/                     # generated images committed here
├── scripts/
│   └── generate-images.js      # Higgsfield MCP (nano_banana_2) → public/ai
├── .env.local.example
├── .gitignore
├── jsconfig.json
├── next.config.mjs
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── SETUP.md
```

---

## 8. Design tokens

| Token        | Value     |
| ------------ | --------- |
| Background   | `#0a0a0a` |
| Accent       | `#00f5ff` |
| Display font | Anton (headings 80–120px+) |
| Body font    | Inter     |

All animations are GPU-friendly (transform/opacity/clip-path only).
