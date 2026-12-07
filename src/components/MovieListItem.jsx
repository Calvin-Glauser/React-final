import { Link } from "react-router-dom"
import useMovieDetails from "../hooks/useMovieDetails"

export default function MovieListItem({ movie }) {
  const { director, loading } = useMovieDetails(movie.imdbID)
  const year = movie.Year && movie.Year !== "N/A" ? movie.Year : "Year unknown"

  return (
    <Link className="movie-list-item" to={`/movie/${movie.imdbID}`}>
      <span className="movie-list-item-title">{movie.Title}</span>
      <span className="movie-list-item-year">{year}</span>
      <span className="movie-list-item-director">
        {loading ? "Loading director..." : director || "Director unknown"}
      </span>
    </Link>
  )
}
