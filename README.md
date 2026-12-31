# Bala Subrahmanyam Pasumarty — Developer Portfolio

A responsive developer portfolio showcasing my full-stack development, AI-integrated applications and academic projects, built with React, TypeScript and Vite.

[View live portfolio](https://my-portfolio-cdxs.vercel.app/) · [GitHub profile](https://github.com/Baluuuuu06)

## Featured projects

| Project | Description | Source |
| --- | --- | --- |
| SkillAura | Learning roadmaps, quizzes, progress analytics and gamification | [Repository](https://github.com/Baluuuuu06/LearningPathDashboard) |
| FoodGuard AI | Evidence-verified multilingual food complaint investigation and resolution | [Repository](https://github.com/Baluuuuu06/FoodGuard---An-Evidence-Verified-Multilingual-Complaint-Resolution-using-AI) |
| Fake Account Detection | Explainable, rule-based profile risk analysis and moderation | [Repository](https://github.com/Baluuuuu06/FakeAccountDetection) |

## Portfolio features

- Introduction, about, skills, project showcase, AI capabilities and recruiter-focused sections.
- Responsive layouts, light/dark themes and motion effects.
- Working project source links; live demo links where available.
- Contact and resume download sections.
- Improved page title and metadata, with reduced-motion support for smooth scrolling.

## Technical stack

React 19 · TypeScript 6 · Vite 8 · Tailwind CSS 4 · Framer Motion · GSAP · Lenis · Three.js / React Three Fiber

## Structure

```text
My-portfolio/
└── frontend/
    ├── public/          # Static assets
    ├── src/
    │   ├── assets/      # Application assets
    │   ├── components/  # Shared UI and motion
    │   ├── context/     # Theme state
    │   ├── sections/    # Portfolio content
    │   ├── App.tsx
    │   └── main.tsx
    ├── package.json
    └── vite.config.ts
```

## Run locally

Prerequisites: Node.js 22.12+ (or 24) and npm.

```bash
git clone https://github.com/Baluuuuu06/My-portfolio.git
cd My-portfolio/frontend
npm ci
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

```bash
npm run build     # TypeScript checks and production bundle
npm run preview   # Preview the built site
npm run lint      # Oxlint
```

See [frontend/README.md](frontend/README.md) for contributor notes.

## Deployment and quality checks

The site is deployed with Vercel using the `frontend/` application as the project root.

On 31 December 2026, the portfolio improvement [PR #1](https://github.com/Baluuuuu06/My-portfolio/pull/1) passed TypeScript/Vite production builds and desktop/mobile browser smoke tests, including project links. Vercel production deployments succeeded after merge; the hosted page returned HTTP 200 with the updated title and the FoodGuard project included in the deployed bundle.

The website is a professional profile, not a certification of the accuracy or production readiness of featured projects. Contact submission uses an external service; never expose private service credentials or send test messages without permission.

## Maintainer

**Bala Subrahmanyam Pasumarty** — B.Tech Computer Science and Engineering undergraduate.

[Live portfolio](https://my-portfolio-cdxs.vercel.app/) · [GitHub](https://github.com/Baluuuuu06)
