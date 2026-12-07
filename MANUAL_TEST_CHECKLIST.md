# Manual test checklist

Tested on: 2026-12-07

- [x] Open the home page and enter the browse page.
- [x] Search for a known movie title and confirm result cards appear.
- [x] Submit an empty search and confirm the app does not show stale results.
- [x] Switch search results between Grid and List.
- [x] Enter a year in the search filter and confirm matching year values appear.
- [x] Open a movie card and confirm the dynamic `/movie/:imdbID` details page loads.
- [x] Confirm a missing poster displays the No poster placeholder.
- [x] Add a movie to Favorites and open `/favorites`.
- [x] Remove a movie from Favorites and confirm the library updates.
- [x] Add a movie to Watchlist and open `/watchlist`.
- [x] Remove a movie from Watchlist and confirm the library updates.
- [x] Reload the page and confirm Favorites and Watchlist persist.
- [x] Open a movie details page and confirm the review form appears.
- [x] Submit an empty review and confirm validation messages appear.
- [x] Submit a valid review and confirm the review appears below the movie.
- [x] Reload the movie page and confirm the review persists.
- [x] Enter an unknown URL and confirm the Not Found page appears.
- [x] Resize the browser to a mobile width and confirm navigation and cards remain usable.
- [x] Test the API error state with network access unavailable or an invalid API response.
- [x] Use the Retry action after an API error and confirm the request runs again.
- [x] Check the browser console and confirm there are no application errors.
