# Agent Instructions — Personal & Academic Portfolio

## 1. Mandatory Brainstorming-First Workflow
The owner of this repo wants a great personal/professional site without babysitting code. **Do NOT write UI code or redesign pages until you have aligned on design and structure.**

1. At the start of every conversation, invoke/read `using-superpowers` (`.agent/skills/using-superpowers/SKILL.md`) before ANY response, and use the `superpowers` brainstorming/planning approach first.
2. Interview the user with **focused, multiple-choice questions (max 3–4 at a time)** to lock down:
   - Aesthetic direction (offer 3 concrete, distinct options tailored to their field—e.g., *Swiss Technical / Grid-driven*, *Editorial Minimal*, *Modern Dark/Light Studio*).
   - Which tabs/sections to enable (About, Projects, Publications, Timeline, News, Fun Facts, CV/Resume).
   - Animation intensity (subtle micro-interactions vs. expressive scroll/hover animations).
   - Media types they plan to showcase (YouTube demos, videos, diagrams, screenshots, GIFs).
3. Present a concise implementation plan (`implementation_plan.md` or bulleted plan) and **wait for explicit approval** before coding.
4. When implementing visual design, invoke the `frontend-design` skill for high-craft typography, layout, and motion—never generic template boilerplate.

## 2. Audience & UX Principles
This site often serves multiple audiences simultaneously:
- **Academic & Research Reviewers:** Need instant clarity (<30 sec scan) on identity and focus areas, a prominent CV/Resume PDF button, Google Scholar/ORCID/GitHub links, and a clean, filterable publications list with one-click "Copy BibTeX", DOI, PDF, and author-name bolding.
- **Industry Teams & Collaborators:** Need visual, scannable project cards with embedded demos (YouTube / looping MP4s / visuals) and crisp impact summaries.
- Always respect `prefers-reduced-motion` and keep initial page load fast.

## 3. Strict Content vs. Code Separation (CRITICAL)
The owner plans to manually edit content files later (often directly in GitHub's web editor) without running an AI.
- **ALL** text, links, projects, timeline entries, news items, fun facts, and publications MUST live in `src/content/` (`*.yaml` and `publications.bib`). Never hardcode personal content inside `.tsx` components.
- Keep every `.yaml` file generously commented with an example entry at the top showing all optional fields.
- Adding a new tab or hiding an existing tab should be togglable from `src/content/profile.yaml`.
- Publications must render automatically from `src/content/publications.bib` (sorted newest first, filterable by type/tag/selected, supporting custom fields like `pdf`, `code`, `video`, `selected`).

## 4. Media & Git Hygiene
- **YouTube embeds** for full demos, talks, and videos longer than ~15 seconds.
- **Local `.mp4`/`.webm`** in `public/media/` only for short, compressed clips (<10 MB). If the user drops a large video (>10 MB), warn them and offer an `ffmpeg` one-liner to compress it before committing.
- Never commit build artifacts (`dist/`) or huge raw files.

## 5. Verification & Git Commit Before Finishing
Before declaring any change done:
1. Run `npm run build` and fix any TypeScript, YAML, or BibTeX parse errors.
2. Verify responsive layout (desktop + mobile) and check that media embeds and hover animations work cleanly without layout shift.
3. Always stage and commit your verified changes (`git add` + `git commit` with a concise, descriptive message) before finishing so work is never left uncommitted.
