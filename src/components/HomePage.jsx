import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import "./HomePage.css"

const API_KEY = "2026b80f"
const posterSearches = ["Inception", "Star Wars", "The Batman", "Harry Potter"]

export default function HomePage() {
  const [posters, setPosters] = useState([])

  useEffect(() => {
    const controller = new AbortController()

    async function loadPosters() {
      try {
        const results = await Promise.all(posterSearches.map(async (query) => {
          const url = new URL("https://www.omdbapi.com/")
          url.search = new URLSearchParams({ s: query, type: "movie", apikey: API_KEY })
          const response = await fetch(url, { signal: controller.signal })
          if (!response.ok) return []

          const data = await response.json()
          return data.Response === "True" ? data.Search || [] : []
        }))

        if (!controller.signal.aborted) {
          const uniquePosters = new Map()
          results.flat().forEach((movie) => {
            if (movie.Poster && movie.Poster !== "N/A") uniquePosters.set(movie.imdbID, movie)
          })
          setPosters([...uniquePosters.values()].slice(0, 24))
        }
      } catch (error) {
        if (!controller.signal.aborted) console.error("Could not load background posters.", error)
      }
    }

    loadPosters()
    return () => controller.abort()
  }, [])

  return (
    <main className="home-page">
      <div className="home-poster-field" aria-hidden="true">
        {posters.map((movie, index) => (
          <img
            className="home-poster"
            key={movie.imdbID}
            src={movie.Poster}
            alt=""
            style={{ "--poster-index": index }}
            loading="lazy"
          />
        ))}
      </div>
      <div className="home-shade" aria-hidden="true" />
      <header className="home-header">
        <span className="home-wordmark">NOTFLIX</span>
        <span className="home-edition">A HOME FOR MOVIE PEOPLE</span>
      </header>
      <section className="home-intro">
        <p className="home-kicker">TONIGHT, THE STORY IS YOURS</p>
        <h1>Find your<br />next favorite.</h1>
        <p className="home-description">
          A world of movies, one good choice away.
        </p>
        <Link className="home-browse-link" to="/browse">Enter the catalog</Link>
      </section>
      <p className="home-footnote">A LITTLE LESS SCROLLING. A LOT MORE CINEMA.</p>
    </main>
  )
}