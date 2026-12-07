import { BrowserRouter, Route, Routes } from "react-router-dom"
import HomePage from "./components/HomePage"
import MovieBrowser from "./components/MovieBrowser"
import { MovieProvider } from "./context/MovieContext.jsx"
import About from "./pages/About"
import Corrections from "./pages/Corrections"
import LibraryPage from "./pages/LibraryPage"
import MovieDetails from "./pages/MovieDetails"
import NotFound from "./pages/NotFound"

export default function App() {
  return (
    <MovieProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/browse" element={<MovieBrowser />} />
          <Route path="/movie/:imdbID" element={<MovieDetails />} />
          <Route path="/favorites" element={<LibraryPage type="favorites" />} />
          <Route path="/watchlist" element={<LibraryPage type="watchlist" />} />
          <Route path="/about" element={<About />} />
          <Route path="/corrections" element={<Corrections />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </MovieProvider>
  )
}