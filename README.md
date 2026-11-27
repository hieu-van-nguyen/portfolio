# Hieu Van Nguyen — Portfolio

A responsive, single-page portfolio site for Hieu Van Nguyen, a full-stack developer. It's built with React and Vite and deployed to GitHub Pages.

**Live site:** https://hieu-van-nguyen.github.io/portfolio/

## Sections

| Section | What it shows |
| --- | --- |
| **Header** | Name and title, a **Download CV** button, a link to the contact form, and links to LinkedIn, GitHub and [dailycodingpractices.com](https://www.dailycodingpractices.com/) |
| **Nav** | A floating icon bar for jumping between sections |
| **About** | Short bio with years of experience, companies and projects |
| **Experience** | Skills, grouped by area |
| **Portfolio** | Project cards with a screenshot, a GitHub link and a live demo link |
| **On GitHub** | Live stats from the GitHub API (public repos, languages, last active), repo counts per language, and the 6 most recently updated repos |
| **Blog** | The 3 latest posts from [dailycodingpractices.com](https://www.dailycodingpractices.com/), loaded live from its WordPress API, with a link to the full blog |
| **Contact** | A contact form that sends email through [EmailJS](https://www.emailjs.com/) |
| **Footer** | Quick links to each section |

The layout adapts to desktop, tablet (≤ 1024px) and mobile (≤ 600px) widths.

## Tech stack

- [React 18](https://react.dev/)
- [Vite](https://vite.dev/) for the dev server and production builds
- Plain CSS, one stylesheet per component, with shared CSS variables in `src/index.css`
- [React Icons](https://react-icons.github.io/react-icons/)
- [EmailJS](https://www.emailjs.com/) for the contact form
- [Vitest](https://vitest.dev/) and [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) for tests
- GitHub Actions and GitHub Pages for deployment

## Getting started

You need [Node.js](https://nodejs.org/) 20 or later.

```bash
git clone https://github.com/hieu-van-nguyen/portfolio.git
cd portfolio
npm install
npm start
```

The dev server opens at http://localhost:3000/portfolio/. The `/portfolio/` path matches where GitHub Pages serves the site.

## Scripts

| Command | What it does |
| --- | --- |
| `npm start` | Start the Vite dev server with hot reload |
| `npm run build` | Build the production site into `build/` |
| `npm run preview` | Serve the production build locally |
| `npm test` | Run tests with Vitest in watch mode (`npx vitest run` runs them once) |
| `npm run test:coverage` | Run tests once and write a coverage report to `coverage/` |
| `npm run deploy` | Build, then publish `build/` to the `gh-pages` branch (manual fallback) |

## Deployment

Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). The workflow runs `npm ci`, `npm test` and `npm run build`, then publishes `build/` to GitHub Pages. If a test fails, nothing is deployed. You can also start a deploy by hand from the Actions tab with **Run workflow**.

For this to work, **Settings → Pages → Source** must be set to **GitHub Actions**.

If you move the site to a different URL, change `base` in [`vite.config.js`](vite.config.js) and `homepage` in `package.json` to match.

## Project structure

```text
├── index.html             # HTML entry point: meta, Open Graph and favicon tags
├── vite.config.js         # Vite and Vitest config (base path, build output, test setup)
├── public/                # Copied as-is to the site root (CV, favicon, manifest, og-image, robots.txt)
└── src/
    ├── index.jsx          # Mounts <App /> into #root
    ├── App.jsx            # Puts the page sections together in order
    ├── index.css          # Global styles and theme variables
    ├── assets/            # Photos, project screenshots, fonts
    ├── components/
    │   ├── header/        # Header.jsx, CTA.jsx, HeaderSocials.jsx
    │   ├── nav/
    │   ├── about/
    │   ├── experience/
    │   ├── portfolio/
    │   ├── github/
    │   ├── blog/
    │   ├── contact/
    │   └── footer/
    └── __test__/          # App.test.jsx
```

Each section lives in its own folder under `src/components/`, as a `ComponentName.jsx` file with a matching `componentname.css`. Any file that contains JSX must use the `.jsx` extension.

## Updating content

- **Projects:** edit the `data` array in [`src/components/portfolio/Portfolio.jsx`](src/components/portfolio/Portfolio.jsx). Put screenshots in `src/assets/`. Use 983×852 images so the cards stay the same height.
- **GitHub:** updates automatically from your public repos. Repo descriptions and website links set on GitHub show on the cards. To hide a repo, add it to `HIDDEN_REPOS` in [`src/components/github/GitHub.jsx`](src/components/github/GitHub.jsx).
- **Blog:** new posts on dailycodingpractices.com show up automatically. The number of posts shown is `POST_COUNT` in [`src/components/blog/Blog.jsx`](src/components/blog/Blog.jsx).
- **CV:** replace `public/cv.pdf`, keeping the file name. It's always at https://hieu-van-nguyen.github.io/portfolio/cv.pdf, so that link is safe to share.
- **Contact form:** the EmailJS service and template IDs are in [`src/components/contact/Contact.jsx`](src/components/contact/Contact.jsx).
- **Link previews:** edit the `og:` meta tags in `index.html` and the image at `public/og-image.png`.
