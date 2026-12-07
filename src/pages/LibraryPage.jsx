import { Link } from "react-router-dom"
import MovieList from "../components/MovieList"
import SiteNavigation from "../components/SiteNavigation"
import { useMovies } from "../context/useMovies"

export default function LibraryPage({ type }) {
  const { favorites, watchlist } = useMovies()
  const isFavorites = type === "favorites"
  const movies = isFavorites ? favorites : watchlist
  const title = isFavorites ? "Favorites" : "Watchlist"
  const emptyText = isFavorites
    ? "You have not favorited any movies yet."
    : "You have not added any movies to your watchlist yet."

  return (
    <div className="app-shell">
      <header className="site-header">
        <Link className="brand" to="/browse" aria-label="Notflix browse">NOTFLIX</Link>
      </header>
      <SiteNavigation />
      <main className="page-content browse-page">
        <div className="browse-heading">
          <p>Your collection</p>
          <h1>{title}</h1>
        </div>
        {movies.length === 0 ? (
          <div className="library-empty">
            <p>{emptyText}</p>
            <Link className="primary-link" to="/browse">Browse movies</Link>
          </div>
        ) : (
          <MovieList movies={movies} layout="grid" />
        )}
      </main>
    </div>
  )
}
