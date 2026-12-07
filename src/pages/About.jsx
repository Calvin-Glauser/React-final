import { Link } from "react-router-dom"

export default function About() {
  return (
    <main className="page-content about-page">
      <p className="browse-kicker">About Notflix</p>
      <h1>A catalog built for discovery.</h1>
      <p className="about-copy">
        Notflix uses the OMDb API to search movie titles and display poster details.
        Save favorites, build a watchlist, and submit a correction for a movie entry.
      </p>
      <Link className="primary-link" to="/corrections">Submit a correction</Link>
    </main>
  )
}
