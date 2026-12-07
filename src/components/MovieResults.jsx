import MovieList from "./MovieList"
import useMovieSearch from "../hooks/useMovieSearch"

export default function MovieResults({
  query,
  layout,
  loadingMessage,
  showError = true,
  yearFilter = "",
}) {
  const { movies, loading, error, retry } = useMovieSearch(query)
  const statusClassName = layout === "carousel" ? "row-status" : "search-message"

  if (error && !showError) return null
  if (error) {
    return (
      <div className={statusClassName} role="alert">
        <p>{error}</p>
        <button type="button" className="action-button" onClick={retry}>Try again</button>
      </div>
    )
  }
  if (loading) {
    return <p className={statusClassName}>{loadingMessage}</p>
  }

  const filteredMovies = yearFilter
    ? movies.filter((movie) => movie.Year?.includes(yearFilter))
    : movies

  return <MovieList movies={filteredMovies} layout={layout} />
}