# Compegence Posts

A React single-page app built on the JSONPlaceholder APIs. No backend required.

## Features

- Home page lists every post (title, content) with the author's name fetched from the Users API
- Post details page with the full post, the author's profile from the user-details API, and the post's comments
- React Router (HashRouter, lazy-loaded routes, 404 page)
- Axios API client with a shared base URL, timeout and friendly error messages
- Context API store (useReducer): posts, users, comments and preferences, with cached fetching and per-resource loading and error state
- Search, author filter, sorting and pagination, all kept in the URL so views can be shared
- Save posts to a favourites page (persisted in localStorage)
- Comment search, sorting and "show more"
- Previous / next post navigation, "more from this author", copy link
- Light theme by default with a dark theme switch in the header (remembered), grid and list layouts
- Skeleton loaders, retry on errors, error boundary, accessible and responsive

## Run

```
npm install
npm run dev
```

Build with `npm run build`.
