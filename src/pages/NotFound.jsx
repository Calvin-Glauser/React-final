import { Link } from "react-router-dom"

export default function NotFound() {
  return (
    <main className="not-found-page">
      <p className="not-found-code">404</p>
      <h1>Scene not found.</h1>
      <p>The page you requested is not in this collection.</p>
      <Link className="primary-link" to="/">Return home</Link>
    </main>
  )
}
