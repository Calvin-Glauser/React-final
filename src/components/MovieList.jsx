import MovieCard from "./MovieCard"
import MovieListItem from "./MovieListItem"

export default function MovieList({ movies, layout = "grid" }) {
  if (movies.length === 0) {
    return <p className="search-message">No movies found.</p>
  }

  if (layout === "carousel") {
    return (
      <div className="movie-list movie-list--carousel">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    )
  }

  if (layout === "row") {
    return (
      <div className="movie-list movie-list--row">
        {movies.map((movie) => (
          <MovieListItem key={movie.imdbID} movie={movie} />
        ))}
      </div>
    )
  }

  return (
    <div className="movie-list movie-list--grid">
      {movies.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} />
      ))}
    </div>
  )
}