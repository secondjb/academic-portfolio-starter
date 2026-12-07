# Academic & Engineering Portfolio Starter

Content-separated portfolio template for researchers, engineers, and technical builders. Built with Vite, React, TypeScript, Tailwind CSS, and Framer Motion.

## What's Included

- **`src/content/`** — All editable site data (no React edits needed for content updates):
  - `profile.yaml`: Bio, links, optional avatar, CV path, author name variants (auto-bolded in publications), and tab toggles.
  - `projects.yaml`: Project cards with tag filtering, impact summary, links, and media.
  - `timeline.yaml`: Education, research, industry roles, and awards.
  - `news.yaml`: Dated announcements.
  - `theme.yaml`: `light` and `dark` color palettes (`defaultMode: "system" | "light" | "dark"`), switchable via the top-right theme toggle.
  - `publications.bib`: Standard BibTeX parsed at build time via `@retorquere/bibtex-parser` (search + tag/selected filtering, `pdf`, `code`, `video`, `selected`, `note`, `tags` + one-click Copy BibTeX).
- **CV Page (`#cv`)** — Structured, print-friendly CV view composed from your content files, plus a PDF download button (`public/cv.pdf`).
- **URL Hash Routing** — Direct links to tabs (`#about`, `#projects`, `#publications`, `#timeline`, `#news`, `#cv`, `#funFacts`).
- **`src/components/MediaEmbed.tsx`** — Supports YouTube URLs, local `.mp4`/`.webm` clips (`public/media/`, keep `<10 MB`), and images/GIFs.
- **`AGENTS.md` & `CLAUDE.md`** — Enforces a brainstorming-first workflow, strict content/code separation, build verification, and committing completed work.
- **`.agent/skills/` & `.claude/skills/`** — Preinstalled `frontend-design` and `superpowers` skills.
- **`vercel.json`** — SPA routing rewrite for Vercel deployments.

## First Steps

1. **Create your repo:** Click **Use this template → Create a new repository** on GitHub, then clone it locally.
2. **Install & preview:**
   ```bash
   npm install
   npm run dev
   ```
3. **Deploy:** Import the repo on [vercel.com](https://vercel.com) and deploy (auto-updates on `git push`).
4. **Customize design (with an AI agent):** Open the repo in Antigravity or Claude Code and paste:
   ```text
   Read AGENTS.md first. Interview me with multiple-choice questions to align on visual style, enabled tabs, and animations before writing any UI code.
   ```
5. **Add your content:** Replace `public/cv.pdf`, add media under `public/media/`, and edit the files in `src/content/`.
6. **Verify before pushing:**
   ```bash
   npm run build
   ```
