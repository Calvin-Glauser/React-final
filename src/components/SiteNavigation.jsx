import { NavLink } from "react-router-dom"

export default function SiteNavigation() {
  return (
    <nav className="site-navigation" aria-label="Main navigation">
      <NavLink to="/browse" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Browse</NavLink>
      <NavLink to="/about" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>About</NavLink>
    </nav>
  )
}
