<div align="center">

# Brian · Developer Portfolio

**A fast, minimal, single-page portfolio for a full-stack software engineer.**

[**View the live site →**](https://portfolio-pi-pied-38.vercel.app)

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white)
![Deployed on Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)

<img src="docs/screenshot-desktop.png" alt="Portfolio home page on desktop" width="100%" />

</div>

## Table of contents

- [Overview](#overview)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Available scripts](#available-scripts)
- [Project structure](#project-structure)
- [Customizing the content](#customizing-the-content)
- [Deployment](#deployment)
- [Contact](#contact)

## Overview

This repository holds the source for my personal portfolio. It gives recruiters, hiring managers and collaborators a quick picture of who I am, what I work with and what I've built, and an easy way to get in touch.

The site is a single scrolling page with four sections:

| Section      | What it shows                                                                 |
| ------------ | ----------------------------------------------------------------------------- |
| **Hero**     | Name, a one-line summary, my current availability and calls to action         |
| **Projects** | Selected work as cards, each with a description, tech stack and source link   |
| **About**    | A short bio, my focus and approach, and the languages and frameworks I use    |
| **Contact**  | Email, GitHub and LinkedIn                                                    |

## Features

- **Animated hero.** A canvas-based flickering grid background and kinetic text for the name, kept subtle so the content stays readable.
- **Responsive layout.** Designed for phones, tablets and wide screens, with a fixed, blurred header for navigation.
- **Statically rendered.** The page is prerendered at build time, so it loads fast and needs no server work per request.
- **Data-driven sections.** Projects, skills and quick facts live in plain arrays, so adding a project is a few lines of code.
- **Accessible markup.** Semantic sections and landmarks, labelled navigation, and descriptive link text.
- **SEO metadata.** Page title and description set through the Next.js Metadata API.
- **Privacy-friendly analytics.** Page views are tracked with Vercel Web Analytics, with no cookies.

<p align="center">
  <img src="docs/screenshot-mobile.png" alt="Portfolio home page on a phone" width="260" />
</p>

## Tech stack

| Area          | Tools                                                                                                  |
| ------------- | ------------------------------------------------------------------------------------------------------ |
| Framework     | [Next.js 16](https://nextjs.org) (App Router) with the [React Compiler](https://react.dev/learn/react-compiler) |
| UI            | [React 19](https://react.dev), [TypeScript 5](https://www.typescriptlang.org)                          |
| Styling       | [Tailwind CSS 4](https://tailwindcss.com), [shadcn/ui](https://ui.shadcn.com), `tw-animate-css`        |
| Animation     | HTML canvas, CSS animations                                                                            |
| Fonts         | [Geist](https://vercel.com/font) via `next/font`                                                       |
| Tooling       | ESLint 9 with `eslint-config-next`                                                                     |
| Hosting       | [Vercel](https://vercel.com), with Vercel Web Analytics                                                |

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org) 20.9 or newer
- npm (comes with Node.js)

### Installation

```bash
git clone https://github.com/barjr/portfolio.git
cd portfolio
npm install
```

### Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The page reloads as you edit files.

### Build for production

```bash
npm run build
npm run start
```

## Available scripts

| Command         | Description                                   |
| --------------- | --------------------------------------------- |
| `npm run dev`   | Start the development server with hot reload  |
| `npm run build` | Create an optimized production build          |
| `npm run start` | Serve the production build locally            |
| `npm run lint`  | Check the code with ESLint                    |

## Project structure

```
portfolio/
├── app/
│   ├── components/         # Page sections
│   │   ├── Header.tsx      # Fixed navigation bar
│   │   ├── Hero.tsx        # Intro with animated background
│   │   ├── About.tsx       # Bio, quick facts and skills
│   │   ├── Projects.tsx    # Project cards
│   │   ├── Contact.tsx     # Email and social links
│   │   ├── Footer.tsx      # Copyright line
│   │   └── SectionHeading.tsx
│   ├── public/             # Images imported by components
│   ├── icon.tsx            # Browser tab icon
│   ├── opengraph-image.tsx # Preview image for shared links
│   ├── globals.css         # Tailwind setup and theme tokens
│   ├── layout.tsx          # Root layout, font and page metadata
│   └── page.tsx            # Puts the sections together
├── components/ui/          # Reusable UI components (shadcn/ui and animated effects)
├── lib/utils.ts            # `cn` helper for merging class names
├── docs/                   # Screenshots used in this README
├── next.config.ts          # Next.js config (React Compiler enabled)
└── package.json
```

## Customizing the content

Most content is stored as plain data at the top of each section component.

**Add a project.** Add an entry to the `projects` array in [`app/components/Projects.tsx`](app/components/Projects.tsx). `sourceUrl`, `liveUrl` and `screenshots` are optional. The "Source code" and "Live site" links only appear when their URLs are set, and a project with `screenshots` gets a full-width card.

```ts
{
  title: 'My Project',
  description: 'What it does and why it matters.',
  technologies: ['TypeScript', 'React'],
  sourceUrl: 'https://github.com/barjr/my-project',
  liveUrl: 'https://my-project.example.com', // optional
},
```

**Update skills or quick facts.** Edit the `skills` and `facts` arrays in [`app/components/About.tsx`](app/components/About.tsx).

**Change the page title or description.** Edit `metadata` in [`app/layout.tsx`](app/layout.tsx).

## Deployment

The site is deployed on [Vercel](https://vercel.com). Every push to `main` triggers a production deployment, and every pull request gets its own preview URL. No environment variables are needed.

To deploy your own copy, import the repository into Vercel. It detects Next.js and uses the default build settings.

## Contact

**Brian**

- Portfolio: [portfolio-pi-pied-38.vercel.app](https://portfolio-pi-pied-38.vercel.app)
- GitHub: [@barjr](https://github.com/barjr)
- LinkedIn: [linkedin.com/in/barjr](https://www.linkedin.com/in/barjr/)

If you have a question about this project or an opportunity to discuss, feel free to reach out.
