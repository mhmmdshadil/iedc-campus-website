# IEDC Campus Website

A minimal, collaborative frontend starter repository for the college Innovation and Entrepreneurship Development Cell (IEDC) website.

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Package Manager:** npm

## Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd iedc-campus-website
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

## Development Commands

```bash
npm run dev        # Start the development server at http://localhost:3000
npm run lint       # Run ESLint checks
npm run typecheck  # Run TypeScript type checking
npm run build      # Create an optimized production build
npm run start      # Start the production server
```

## Folder Structure

```text
iedc-campus-website/
├── public/
│   └── images/
│       ├── events/
│       ├── gallery/
│       └── team/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── about/page.tsx
│   │   ├── events/page.tsx
│   │   ├── gallery/page.tsx
│   │   ├── execom/page.tsx
│   │   └── contact/page.tsx
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Events.tsx
│   │   ├── Gallery.tsx
│   │   ├── Execom.tsx
│   │   └── UI.tsx
│   ├── data/
│   │   └── content.ts
│   └── lib/
│       └── utils.ts
├── .github/
│   └── pull_request_template.md
├── .gitignore
├── package.json
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
├── eslint.config.mjs
├── README.md
└── CONTRIBUTING.md
```

## Available Routes

- `/` — Homepage (Hero, About, Focus Areas, Events, Gallery, Execom, Call to Action, Footer)
- `/about` — About IEDC
- `/events` — Events listing
- `/gallery` — Photo gallery
- `/execom` — Executive Committee
- `/contact` — Contact information

## Contribution Workflow

- Branch from `development` using `feature/<task-name>`.
- Open pull requests into `development`.
- Keep changes scoped to your assigned section or page.
- See [CONTRIBUTING.md](./CONTRIBUTING.md) for full guidelines.
