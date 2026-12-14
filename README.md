# Interactive Portfolio — INFORCE Internship Assessment

An upgraded multi-page portfolio web application developed for the INFORCE Internship Program. Building on the initial learning-plan prototype, this version separates HTML, CSS, and JavaScript into dedicated modular files, replaces Tailwind CSS with custom CSS3, adds two functional pages (`projects.html` and `github.html`), and integrates the public GitHub REST API.

> Detailed development notes, AI usage disclosure, and full step-by-step test cases are available in [`DOCUMENTATION.md`](./DOCUMENTATION.md).

## Technologies Used

- **HTML5** – Semantic multi-page structure (`<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`).
- **CSS3 (Custom)** – Modular styling using CSS custom properties (`:root` and `html.dark`) for Light/Dark mode, Flexbox, CSS Grid, and responsive media queries (no external CSS frameworks).
- **JavaScript (ES6+)** – Client-side logic for DOM manipulation, event handling, input validation, `localStorage` persistence, and asynchronous `fetch()` requests.
- **LocalStorage API** – Browser persistence for theme selection, learning goals, and custom projects[cite: 1, 2].
- **GitHub REST API** – Live retrieval of public repositories via `fetch()` and `async`/`await`.

## Project Structure

```text
├── index.html          # Home page: profile overview, skills, and interactive learning goals
├── projects.html       # Projects page: add, delete, filter by technology, and search projects
├── github.html         # GitHub API page: live public repositories loaded from GitHub
├── README.md           # Project overview, technical decisions, API integration, and test summary
├── DOCUMENTATION.md    # Detailed engineering report, AI disclosure, and test scenarios
├── css/
│   ├── variables.css   # Color variables for light and dark themes
│   ├── base.css        # Reset, layout containers, cards, footer, and responsive breakpoints
│   └── components.css  # Navbar, hero section, buttons, filters, goal items, and cards
└── js/
    ├── common.js       # Shared light/dark theme switcher and mobile menu behavior
    ├── goals.js        # Learning goals CRUD, filtering, progress bar, and localStorage
    ├── projects.js     # Adding, deleting, filtering, and searching projects with localStorage
    └── github.js       # GitHub REST API integration with loading, empty, and error states