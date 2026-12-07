# Notflix

Notflix is a React movie discovery app built with the OMDb API. It includes browsing, search, movie details, favorites, a watchlist, and movie reviews.

## Features

- Home, browse, details, favorites, watchlist, about, and not found pages
- Dynamic movie routes using `/movie/:imdbID`
- Shared favorites and watchlist state with Context and `useReducer`
- Local persistence for favorites, watchlists, and movie reviews
- Controlled review form with name, rating, and text validation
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

The automated suite uses Vitest and React Testing Library. It covers shared state, empty library routes, unknown routes, review validation, and successful review submission.

Run:

```sh
npm test
```

The manual test checklist is in `MANUAL_TEST_CHECKLIST.md`.

## Routes

- `/` Home
- `/browse` Movie browse and search
- `/movie/:imdbID` Dynamic movie details and reviews
- `/favorites` Saved favorites
- `/watchlist` Saved watchlist
- `/about` Project information
- `*` Not Found page

## Repository

https://github.com/Calvin-Glauser/React-final

## Reflection

The hardest bug was keeping shared favorites and watchlist state consistent between cards, details, persisted storage, and library routes. I solved it by moving that state into a single Context provider and `useReducer` flow. This project gave me a clearer understanding of route parameters, derived state, custom hooks, controlled forms, and API error boundaries in React.

## Prompt log

Use this section to record prompts used with AI tools.



### Prompt entries

Install vite with react, then push to github and also install react router.

Following the rules in agents.md please style the site taking insperation from netflix using consistent sizing colors and style choices around the entire site, do a small sample of the site first then let me review and approve the rest 


Following the rules in agents.md please fix the grid/list feature so you have it that the grid stays the same, but when i go list it just displays the name of the movie with the year next to it and the director name only when using the search feature and when you toggle it on. with consistent styling that the rest of the site has

could you on the regular home page have the movies in the "spiderman" section for example (though i want this for all of them), but have them side scroll instead of having all already on the main page in a grid

(ask mode) Why is vite throwing an error and not loading the page?

Could you rewrite the readme to satisfy the following requirements:Complete README; thoughtful reflection; complete AI Use Log (if AI was used); regular, clear commits and add our chatlogs summarized if you have too

