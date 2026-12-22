# Baptiste Chaudron — Portfolio

Source code of my personal portfolio: who I am, my skills, my projects and my CV.
The site is available in French and English, with a light and a dark theme.

## Tech stack

- [React 19](https://react.dev/) and [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) for the dev server and build
- [Tailwind CSS 3](https://v3.tailwindcss.com/) for styling
- [React Router 7](https://reactrouter.com/) for navigation

## Getting started

You need Node.js 20 or later.

```bash
git clone https://github.com/BaptChau/react-portfolio.git
cd react-portfolio
npm install
npm run dev
```

The site opens at <http://localhost:3000>.

| Command             | Description                                      |
| ------------------- | ------------------------------------------------ |
| `npm run dev`       | Start the dev server                             |
| `npm run build`     | Type-check, then build for production in `build/` |
| `npm run preview`   | Serve the production build locally               |
| `npm run typecheck` | Type-check only                                  |

## Project structure

```
src/
├── assets/       Images and CV
├── components/   Shared components
├── hooks/        useTheme (light / dark theme)
├── i18n/         Translations and language context
├── pages/        One component per route
├── App.tsx       Navigation bar and routes
└── index.css     Tailwind layers and colour classes
```

## Translations

All text lives in `src/i18n/fr.tsx` and `src/i18n/en.tsx`. Components read it with the `useLanguage` hook:

```tsx
const { t } = useLanguage();

return <h2>{t.about.skillsTitle}</h2>;
```

The first visit uses the browser's language: French if it is set to French, English otherwise.
The FR / EN button in the navigation bar switches language, and the choice is saved in `localStorage`.

To add or change text, edit both files. The French file defines the `Translation` type, so
`npm run typecheck` fails if a key is missing in English. Technology badges are shown as is, unless
they have an entry in `tags`.

## Contact

[LinkedIn](https://www.linkedin.com/in/baptiste-chaudron-61a118161/) · [GitHub](https://github.com/BaptChau)
