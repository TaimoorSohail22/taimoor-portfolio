# Taimoor Sohail — Portfolio

A premium, animated personal portfolio built with **React + Vite**, **Tailwind CSS**, and **Framer Motion**.

## ✨ Features

- Glassmorphism UI with a blue/purple gradient theme
- Dark / light mode (persisted, respects system preference)
- Animated loading screen
- Typing effect hero section
- Canvas particle background + floating gradient blobs
- Scroll-triggered reveal animations
- Animated skill progress bars
- Custom cursor with hover states (desktop)
- GitHub stats, streak, and top languages (via github-readme-stats)
- Contact form (ready to wire up to Formspree / EmailJS / your API)
- Scroll-to-top button
- Fully responsive, SEO-optimized (meta tags, OG tags, JSON-LD, sitemap, robots.txt)
- Clean, modular folder structure

## 🗂 Project Structure

```
src/
  components/      # All UI sections & reusable pieces
  context/         # Theme (dark/light) context
  hooks/           # Custom hooks (typing effect)
  data.js          # All personal content (single source of truth)
  App.jsx
  main.jsx
  index.css
public/
  favicon.svg, robots.txt, sitemap.xml
```

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## ✏️ Customizing Content

All personal info, skills, projects, timeline, achievements, and certifications live in **`src/data.js`** — edit that single file to update the entire site.

To wire the contact form to a real backend, update the `handleSubmit` function in `src/components/Contact.jsx` (Formspree, EmailJS, or your own API route all work well).

## ☁️ Deploying to Vercel

1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Deploy — a `vercel.json` is already included for SPA routing.

Alternatively, with the Vercel CLI:

```bash
npm i -g vercel
vercel
```

## 🛠 Tech Stack

- [React 18](https://react.dev)
- [Vite](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [react-icons](https://react-icons.github.io/react-icons/)

---

Built with care by Taimoor Sohail.
