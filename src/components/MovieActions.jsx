import { useMovies } from "../context/useMovies"

export default function MovieActions({ movie, compact = false }) {
  const { isFavorite, isInWatchlist, toggleFavorite, toggleWatchlist } = useMovies()

  if (!movie?.imdbID) return null

  return (
    <div className={compact ? "movie-actions compact" : "movie-actions"}>
      <button
        type="button"
        className={isFavorite(movie.imdbID) ? "action-button active" : "action-button"}
        onClick={() => toggleFavorite(movie)}
        aria-pressed={isFavorite(movie.imdbID)}
      >
        {isFavorite(movie.imdbID) ? "Favorited" : "Favorite"}
      </button>
      <button
        type="button"
        className={isInWatchlist(movie.imdbID) ? "action-button active" : "action-button"}
        onClick={() => toggleWatchlist(movie)}
        aria-pressed={isInWatchlist(movie.imdbID)}
      >
        {isInWatchlist(movie.imdbID) ? "In watchlist" : "Add to watchlist"}
      </button>
    </div>
  )
}
