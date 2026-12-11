# Waymark — React Router DOM Photography & Field Journal

Waymark is a responsive, editorial-style personal photography and field journal built to demonstrate client-side multi-page routing with `react-router-dom`. It provides four core routes (`Home`, `Dashboard`, `Login`, and `Signup`) plus a `NotFound` fallback route inside a consistent, accessible layout.

## Implemented Routes

| Route | Component | Purpose |
| --- | --- | --- |
| `/` | `Home` | Two-column editorial journal with a sidebar (About, Popular Posts, Tags) and a main story column featuring photography, expandable field notes, and a secondary story card |
| `/dashboard` | `Dashboard` | Editorial workspace with a welcome banner, navigation shortcuts, interactive story draft checklist, and a field notes scratchpad |
| `/login` | `Login` | Centered login card with email and password validation, show/hide password toggle, and link to Signup |
| `/signup` | `Signup` | Centered registration card with full name, email format validation, minimum password length check, password confirmation match check, and link to Login |
| `*` | `NotFound` | 404 fallback page for unknown routes with a link back to Home |

## Main Features

- **Client-Side Routing (`react-router-dom`)**: Uses `BrowserRouter`, `Routes`, `Route`, `Link`, and `NavLink` with active route styling (`aria-current="page"` and active classes).
- **Horizontal Editorial Navbar**: Brand mark and name on the left, `Home` and `Dashboard` links, and `Login` / `Signup` action buttons on the right, plus a collapsible mobile navigation menu on smaller screens.
- **Two-Column Home Layout**: Sidebar with an About introduction, clickable Popular Posts to switch the featured story, and interactive topic Tags to filter stories alongside a featured photograph and story feed.
- **Editorial Dashboard**: Manage story drafts (add, toggle, remove) and jot down field notes with a live character counter.
- **Accessible Form Validation**: Explicit `<label>` associations, inline error messages (`role="alert"`, `aria-invalid`, `aria-describedby`), and clear client-side validation feedback without a backend server.
- **Semantic HTML5 Structure**: Uses `<header>`, `<nav>`, `<main>`, `<aside>`, `<section>`, `<article>`, and `<footer>`.

## Technologies Used

- React 19
- React Router DOM 7
- Vite 8
- Plain CSS (custom properties, CSS Grid, Flexbox, responsive media queries)

## Project Structure

```text
Task 28/
├── public/
│   ├── images/
│   │   ├── featured-coast.jpg
│   │   └── story-street.jpg
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Footer.jsx
│   │   └── Navbar.jsx
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── NotFound.jsx
│   │   └── Signup.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Installation and Usage

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Run the linter:
   ```bash
   npm run lint
   ```
4. Build for production:
   ```bash
   npm run build
   ```
5. Preview the production build locally:
   ```bash
   npm run preview
   ```

## Design and Implementation Decisions

- **Editorial Composition & Restrained Palette**: Paired a warm stone-paper background (`#f6f4ef`), crisp white cards (`#ffffff`), and subtle borders (`#e2ddd3`) with deep pine-green accents (`#2f5d50`) and Georgia serif headings for an editorial journal feel without heavy gradients or oversized containers.
- **Interactive Sidebar & Story Feed**: Instead of static placeholder links, the sidebar's Popular Posts and Tags update the featured story and filter the feed using local React state.
- **Frontend-Only Auth Forms**: Login and Signup perform client-side validation and clearly state upon valid submission that no backend authentication service is connected.
- **Configurable Base Path for GitHub Pages**: `vite.config.js` reads `process.env.VITE_BASE_PATH || '/'` and `BrowserRouter` passes `basename={import.meta.env.BASE_URL}`. Local development works at `/`, while GitHub Pages deployments can pass `VITE_BASE_PATH=/<repository-name>/` during `npm run build`.
  - *Note on GitHub Pages & `BrowserRouter`*: Static hosts like GitHub Pages serve `404.html` when a user refreshes or directly opens a nested route such as `/dashboard`. To support direct refreshes on GitHub Pages with `BrowserRouter`, copy `dist/index.html` to `dist/404.html` during deployment.
