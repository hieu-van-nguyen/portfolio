# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Common Commands

- Develop: `npm start` (Vite dev server at http://localhost:3000/portfolio/)
- Build: `npm run build`
- Test: `npm test` (Vitest, watch mode; `npx vitest run` runs once)
- Preview production build: `npm run preview`
- Deploy: `npm run deploy`

## Architecture and Structure

This is a React application built with Vite (migrated from Create React App). Config is in `vite.config.js`: `base` is `/portfolio/` for GitHub Pages and output goes to `build/`. Files containing JSX must use the `.jsx` extension.

### Project Structure
- `index.html`: HTML entry point (at the project root, as Vite requires).
- `src/App.jsx`: Main application component that assembles the various sections of the portfolio.
- `src/components/`: Feature-based component organization. Each directory typically contains:
  - `[ComponentName].jsx`: The React component logic.
  - `[componentname].css`: Component-specific styling.
- `src/assets/`: Contains static resources including images, custom fonts, and the CV PDF.
- `public/`: Static assets available at the root of the site.

### Component Pattern
The project follows a modular component structure where each major section of the landing page (About, Experience, Portfolio, Services, Contact, etc.) is isolated in its own component folder within `src/components/`.
