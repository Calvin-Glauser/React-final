import { useState } from "react"
import { Link } from "react-router-dom"

export default function MovieCard({ movie }) {
  const [posterFailed, setPosterFailed] = useState(false)
  const hasPoster = movie.Poster && movie.Poster !== "N/A" && !posterFailed

  return (
    <article className="movie-card">
      <Link className="movie-card-link" to={`/movie/${movie.imdbID}`} aria-label={`View ${movie.Title} details`}>
        {hasPoster ? (
          <img
            className="movie-poster"
            src={movie.Poster}
            alt={`${movie.Title} poster`}
            loading="lazy"
            onError={() => setPosterFailed(true)}
          />
        ) : (
          <div
            className="movie-poster-placeholder"
            role="img"
            aria-label={`No poster available for ${movie.Title}`}
          >
            No poster
          </div>
        )}
        <h3>{movie.Title}</h3>
      </Link>
    </article>
  )
}