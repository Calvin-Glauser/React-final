import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import MovieActions from "../components/MovieActions"
import MovieReviews from "../components/MovieReviews"

const API_KEY = "2026b80f"

export default function MovieDetails() {
  const { imdbID } = useParams()
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadMovie() {
      setLoading(true)
      setError(null)

      try {
        const url = new URL("https://www.omdbapi.com/")
        url.search = new URLSearchParams({ i: imdbID, plot: "full", apikey: API_KEY })
        const response = await fetch(url, { signal: controller.signal })
        if (!response.ok) throw new Error(`Movie request failed with status ${response.status}.`)

        const data = await response.json()
        if (data.Response === "False") throw new Error(data.Error || "Movie details could not be loaded.")
        setMovie(data)
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(requestError.message || "Movie details could not be loaded.")
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    loadMovie()
    return () => controller.abort()
  }, [imdbID])

  if (loading) return <main className="detail-page"><p className="search-message">Loading movie details...</p></main>
  if (error) return <main className="detail-page"><p className="search-message" role="alert">{error}</p><Link className="text-link" to="/browse">Back to Browse</Link></main>

  return (
    <main className="detail-page">
      <Link className="text-link detail-back" to="/browse">Back to Browse</Link>
      <article className="detail-card">
        {movie.Poster && movie.Poster !== "N/A" ? (
          <img className="detail-poster" src={movie.Poster} alt={`${movie.Title} poster`} />
        ) : (
          <div className="detail-poster-placeholder">No poster</div>
        )}
        <div className="detail-copy">
          <p className="detail-meta">{movie.Year} · {movie.Rated} · {movie.Runtime}</p>
          <h1>{movie.Title}</h1>
          <p className="detail-plot">{movie.Plot}</p>
          <MovieActions movie={movie} />
          <dl className="detail-facts">
            <div><dt>Director</dt><dd>{movie.Director}</dd></div>
            <div><dt>Cast</dt><dd>{movie.Actors}</dd></div>
            <div><dt>Genre</dt><dd>{movie.Genre}</dd></div>
            <div><dt>IMDb</dt><dd>{movie.imdbRating}</dd></div>
          </dl>
        </div>
      </article>
      <MovieReviews movie={movie} />
    </main>
  )
}
