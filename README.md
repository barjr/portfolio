# Portfolio

My personal portfolio site: a single-page introduction to who I am, what I work with, and what I've built.

**Live site:** https://portfolio-pi-pied-38.vercel.app

## What's on the page

- **Hero**: animated intro text
- **About**: a short bio, my focus, and the languages and frameworks I use
- **Projects**: selected work with tech stack and source links
- **Contact**: email, GitHub and LinkedIn

## Built with

- [Next.js](https://nextjs.org) 16 (App Router) and React 19, with the React Compiler enabled
- TypeScript
- Tailwind CSS 4 and shadcn/ui
- Motion for animation
- Vercel for hosting and analytics

## Running locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command         | What it does                     |
| --------------- | -------------------------------- |
| `npm run dev`   | Start the dev server             |
| `npm run build` | Build for production             |
| `npm run start` | Serve the production build       |
| `npm run lint`  | Run ESLint                       |

## Project layout

```
app/
  page.tsx          Page composition (Header, Hero, About, Projects, Contact)
  layout.tsx        Root layout, font and page metadata
  components/       The page sections
components/ui/      Reusable UI pieces (buttons, dock, particles, kinetic text)
lib/utils.ts        Class name helper
```

To add a project, add an entry to the `projects` array in `app/components/Projects.tsx`.

## Contact

- GitHub: [@barjr](https://github.com/barjr)
- LinkedIn: [barjr](https://www.linkedin.com/in/barjr/)
