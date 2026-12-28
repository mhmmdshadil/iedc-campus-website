# Contributing Guidelines

Welcome to the IEDC Campus Website repository. Follow these guidelines so team members can work independently without merge conflicts.

## Branching Strategy

- **`main`** — Stable releases only. Do not push directly to `main`.
- **`development`** — Integration branch where completed features are merged and tested together.
- **`feature/*`** — Create a dedicated branch from `development` for each task (for example, `feature/events-section` or `feature/contact-page`).

## Pull Requests

- Always open pull requests **into `development`**.
- Keep each pull request focused on a single task or section.
- Run `npm run lint`, `npm run typecheck`, and `npm run build` before requesting a review.

## Commit Messages

Use clear, descriptive commit messages that explain what changed:

- `feat: add events grid layout`
- `fix: adjust mobile navbar spacing`
- `docs: update README setup steps`

## Working Independently

- Work inside your assigned section component (`src/components/`) or route (`src/app/`).
- Keep all placeholder and sample data in `src/data/content.ts`.
- **Avoid unnecessary modifications to shared components** (`src/components/UI.tsx`, `src/components/Navbar.tsx`, `src/components/Footer.tsx`) and global configuration files unless coordinated with the team.
