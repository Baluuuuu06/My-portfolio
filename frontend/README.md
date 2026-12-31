# Portfolio frontend

This is the React + TypeScript + Vite application powering [Bala Subrahmanyam Pasumarty's portfolio](https://my-portfolio-cdxs.vercel.app/).

For the project overview, featured projects and overall structure, start with the [repository README](../README.md).

## Development

Use Node.js 22.12+ (or 24) and npm. From the `frontend/` directory:

```bash
npm ci
npm run dev
```

## Checks

| Command | Purpose |
| --- | --- |
| `npm run build` | TypeScript project build and Vite production bundle |
| `npm run preview` | Serve the built application locally |
| `npm run lint` | Oxlint |

## Where to edit

- `src/sections/Projects.tsx` — project showcase, verified descriptions and repository/demo links.
- `src/sections/Skills.tsx` — skills displayed on the portfolio.
- `src/sections/Contact.tsx` — contact interface and service integration.
- `src/components/LenisProvider.tsx` — smooth scrolling and lifecycle management.
- `src/context/ThemeContext.tsx` — theme state.
- `index.html` — document title and description metadata.

Keep project claims evidence-based, maintain responsive layouts and respect existing motion/accessibility preferences. Validate UI changes at desktop and mobile sizes and run the production build before merging. Never commit real contact-service secrets.
