# Notflix

Notflix is a React movie discovery app built with the OMDb API. It includes browsing, search, movie details, favorites, a watchlist, and a correction form.

## Features

- Home, browse, details, favorites, watchlist, corrections, about, and not found pages
- Dynamic movie routes using `/movie/:imdbID`
- Shared favorites and watchlist state with Context and `useReducer`
- Local persistence with `localStorage`
- Controlled correction form with field validation
- Custom `useMovieSearch` hook
- Loading, empty, error, and retry API states
- Grid and list search layouts
- Year filtering for search results
- Responsive navigation and movie layouts

## Tech stack

- React
- React Router
- Vite
- JavaScript
- CSS
- OMDb API
- Vitest
- React Testing Library

## Setup

Requirements: Node.js and npm.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite.

## Available commands

```sh
npm run dev
npm run build
npm run lint
npm test
npm run test:watch
npm run preview
```

## Testing

The automated suite uses Vitest and React Testing Library. It covers shared state, empty library routes, unknown routes, form validation, and successful correction submission.

Run:

```sh
npm test
```

The completed manual test checklist is in `MANUAL_TEST_CHECKLIST.md`.

## Routes

- `/` Home
- `/browse` Movie browse and search
- `/movie/:imdbID` Dynamic movie details
- `/favorites` Saved favorites
- `/watchlist` Saved watchlist
- `/corrections` Correction form
- `/about` Project information
- `*` Not Found page

## Repository

https://github.com/Calvin-Glauser/React-final

## Reflection

I verified the app with lint, production builds, automated tests, and manual browser checks. The hardest bug was keeping shared favorites and watchlist state consistent between cards, details, persisted storage, and library routes. I solved it by moving that state into a single Context provider and `useReducer` flow. This project gave me a clearer understanding of route parameters, derived state, custom hooks, controlled forms, and API error boundaries in React.
