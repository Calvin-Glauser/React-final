import { NavLink } from "react-router-dom"
import { useMovies } from "../context/useMovies"

export default function SiteNavigation() {
  const { favoriteCount, watchlistCount } = useMovies()

  return (
    <nav className="site-navigation" aria-label="Main navigation">
      <NavLink to="/browse" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Browse</NavLink>
      <div className="library-counts">
        <NavLink to="/favorites">Favorites {favoriteCount}</NavLink>
        <span aria-hidden="true"> · </span>
        <NavLink to="/watchlist">Watchlist {watchlistCount}</NavLink>
      </div>
      <NavLink to="/corrections" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Corrections</NavLink>
      <NavLink to="/about" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>About</NavLink>
    </nav>
  )
}
