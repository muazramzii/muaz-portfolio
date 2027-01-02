# Muaz Ramzi — Portfolio

**[▶ View the live site](https://muaz-portfolio.muazramzi-123.workers.dev)** · [GitHub profile](https://github.com/muazramzii)

My personal portfolio: projects with screenshots and live demos, work experience, certifications, a résumé preview and a contact form.

**Built with** React, Vite, Tailwind CSS and Framer Motion.

## Features

- Filterable project gallery with a detail view for each project
- Résumé preview and PDF download
- Dark and light themes, reduced-motion support and a responsive layout
- SEO metadata and JSON-LD
- Contact form with validation, sent through Formspree

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
```

Build for production with `npm run build` (output in `dist/`), and preview it with `npm run preview`.

## Project structure

```
src/
  data.js                    # all content: profile, experience, projects, skills, certificates
  components/                # one component per section
  context/ThemeContext.jsx   # dark and light theme
  App.jsx                    # page composition
  index.css                  # theme tokens and utilities
```
