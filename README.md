# Portfolio

A React + Vite portfolio site, styled for a Data Analytics / Data Engineering profile.

## What's inside

- `src/components/` — Header, Hero, Projects, About, Contact, Footer
- `src/data/projects.js` — **edit this file first**, it's all your placeholder project content
- `src/index.css` — design tokens (colors, fonts) — change once, updates everywhere

## Run locally

```bash
npm install
npm run dev
```

Opens at http://localhost:5173

## Status

Filled in with Devashish Bhadoria's real resume content: bio, skills, USAA/WebCraft
experience, and the 3 resume projects (Airbnb dbt/Snowflake, Spotify Azure pipeline,
USAA P&C reporting warehouse). `public/resume.pdf` is the actual resume.

Two things still worth doing:
1. **GitHub links** in `src/data/projects.js` and `Contact.jsx` currently point to the
   GitHub profile (`github.com/Devashish4444`) — link each project to its specific repo
   once those are public.
2. **Demo links** (`links.demo` in `projects.js`) are still `#` placeholders — add live
   dashboard/demo links if any exist, or remove the "Live demo" link for projects that
   don't have one.

## If you want to further customize

- **`src/index.css`** — design tokens (colors, fonts) — change once, updates everywhere
- **`src/components/Hero.jsx`** — role titles (the typing animation array) and intro copy
- **`public/favicon.svg`** — swap if you want a different mark

## Deploy to Vercel

**Option A — via GitHub (recommended):**
1. Push this folder to a new GitHub repo
2. Go to [vercel.com/new](https://vercel.com/new), import the repo
3. Framework preset: Vite (auto-detected). Click Deploy.
4. Every push to `main` auto-deploys after this.

**Option B — via CLI:**
```bash
npm install -g vercel
vercel
```
Follow the prompts — it'll detect the Vite config automatically.

## Build for production (manual check)

```bash
npm run build
npm run preview
```
