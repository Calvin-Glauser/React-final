import { useEffect, useReducer } from "react"
import { MovieContext } from "./movieContext"

const initialState = {
  favorites: [],
  watchlist: [],
}

function readStoredState() {
  try {
    const storedState = JSON.parse(localStorage.getItem("notflix-movie-state"))
    if (!storedState) return initialState
    return {
      favorites: Array.isArray(storedState.favorites) ? storedState.favorites : [],
      watchlist: Array.isArray(storedState.watchlist) ? storedState.watchlist : [],
    }
  } catch {
    return initialState
  }
}

function movieReducer(state, action) {
  switch (action.type) {
    case "TOGGLE_FAVORITE": {
      const exists = state.favorites.some((movie) => movie.imdbID === action.movie.imdbID)
      return {
        ...state,
        favorites: exists
          ? state.favorites.filter((movie) => movie.imdbID !== action.movie.imdbID)
          : [...state.favorites, action.movie],
      }
    }
    case "TOGGLE_WATCHLIST": {
      const exists = state.watchlist.some((movie) => movie.imdbID === action.movie.imdbID)
      return {
        ...state,
        watchlist: exists
          ? state.watchlist.filter((movie) => movie.imdbID !== action.movie.imdbID)
          : [...state.watchlist, action.movie],
      }
    }
    default:
      return state
  }
}

export function MovieProvider({ children }) {
  const [state, dispatch] = useReducer(movieReducer, initialState, readStoredState)

  useEffect(() => {
    localStorage.setItem("notflix-movie-state", JSON.stringify(state))
  }, [state])

  const value = {
    ...state,
    favoriteCount: state.favorites.length,
    watchlistCount: state.watchlist.length,
    isFavorite: (imdbID) => state.favorites.some((movie) => movie.imdbID === imdbID),
    isInWatchlist: (imdbID) => state.watchlist.some((movie) => movie.imdbID === imdbID),
    toggleFavorite: (movie) => dispatch({ type: "TOGGLE_FAVORITE", movie }),
    toggleWatchlist: (movie) => dispatch({ type: "TOGGLE_WATCHLIST", movie }),
  }

  return <MovieContext.Provider value={value}>{children}</MovieContext.Provider>
}
