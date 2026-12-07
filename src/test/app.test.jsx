import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { MemoryRouter, Route, Routes } from "react-router-dom"
import { MovieProvider } from "../context/MovieContext.jsx"
import { useMovies } from "../context/useMovies"
import LibraryPage from "../pages/LibraryPage"
import NotFound from "../pages/NotFound"
import MovieReviews from "../components/MovieReviews"
import { validateReview } from "../utils/reviews"

function StateProbe() {
  const { favoriteCount, watchlistCount, toggleFavorite, toggleWatchlist } = useMovies()
  const movie = { imdbID: "tt-test", Title: "Test Movie", Poster: "N/A", Year: "2026" }

  return (
    <>
      <span>Favorites {favoriteCount}</span>
      <span>Watchlist {watchlistCount}</span>
      <button onClick={() => toggleFavorite(movie)}>Favorite test</button>
      <button onClick={() => toggleWatchlist(movie)}>Watchlist test</button>
    </>
  )
}

describe("Notflix requirements", () => {
  it("renders favorites and watchlist counts from shared context", async () => {
    render(<MovieProvider><StateProbe /></MovieProvider>)
    const user = userEvent.setup()

    await user.click(screen.getByRole("button", { name: "Favorite test" }))
    await user.click(screen.getByRole("button", { name: "Watchlist test" }))

    expect(screen.getByText("Favorites 1")).toBeInTheDocument()
    expect(screen.getByText("Watchlist 1")).toBeInTheDocument()
  })

  it("shows an empty watchlist state for a library route", () => {
    render(
      <MovieProvider>
        <MemoryRouter>
          <LibraryPage type="watchlist" />
        </MemoryRouter>
      </MovieProvider>,
    )

    expect(screen.getByRole("heading", { name: "Watchlist" })).toBeInTheDocument()
    expect(screen.getByText("You have not added any movies to your watchlist yet.")).toBeInTheDocument()
  })

  it("renders the Not Found page for an unknown route", () => {
    render(
      <MemoryRouter initialEntries={["/missing"]}>
        <Routes>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </MemoryRouter>,
    )

    expect(screen.getByRole("heading", { name: "Scene not found." })).toBeInTheDocument()
  })

  it("validates required review fields", () => {
    const errors = validateReview({ name: "", rating: "", text: "short" })

    expect(errors.name).toBeTruthy()
    expect(errors.rating).toBeTruthy()
    expect(errors.text).toBeTruthy()
  })

  it("shows review validation errors after submission", async () => {
    render(<MovieReviews movie={{ imdbID: "tt-test", Title: "Test Movie" }} />)
    const user = userEvent.setup()

    await user.click(screen.getByRole("button", { name: "Post review" }))

    expect(screen.getByText("Enter your name.")).toBeInTheDocument()
    expect(screen.getByText("Choose a rating from 1 to 5.")).toBeInTheDocument()
  })

  it("posts a valid movie review", async () => {
    render(<MovieReviews movie={{ imdbID: "tt-test", Title: "Test Movie" }} />)
    const user = userEvent.setup()

    await user.type(screen.getByLabelText("Name"), "Calvin")
    await user.selectOptions(screen.getByLabelText("Rating"), "5")
    await user.type(screen.getByLabelText("Review"), "A great movie with a strong story.")
    await user.click(screen.getByRole("button", { name: "Post review" }))

    expect(screen.getByRole("heading", { name: "Calvin" })).toBeInTheDocument()
    expect(screen.getByText("A great movie with a strong story.")).toBeInTheDocument()
  })
})
