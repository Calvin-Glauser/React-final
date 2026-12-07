import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { MemoryRouter, Route, Routes } from "react-router-dom"
import { MovieProvider } from "../context/MovieContext.jsx"
import { useMovies } from "../context/useMovies"
import LibraryPage from "../pages/LibraryPage"
import NotFound from "../pages/NotFound"
import Corrections from "../pages/Corrections"
import { validateForm } from "../utils/corrections"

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

  it("validates required correction form fields", () => {
    const errors = validateForm({ title: "", year: "24", correctionType: "", email: "bad", details: "short" })

    expect(errors.title).toBeTruthy()
    expect(errors.year).toBeTruthy()
    expect(errors.correctionType).toBeTruthy()
    expect(errors.email).toBeTruthy()
    expect(errors.details).toBeTruthy()
  })

  it("shows form validation errors after submission", async () => {
    render(<Corrections />)
    const user = userEvent.setup()

    await user.click(screen.getByRole("button", { name: "Submit correction" }))

    expect(screen.getByText("Enter the movie title.")).toBeInTheDocument()
    expect(screen.getByText("Enter a valid email address.")).toBeInTheDocument()
  })

  it("shows success after a valid correction submission", async () => {
    render(<Corrections />)
    const user = userEvent.setup()

    await user.type(screen.getByLabelText("Movie title"), "Test Movie")
    await user.type(screen.getByLabelText("Release year"), "2026")
    await user.selectOptions(screen.getByLabelText("Correction type"), "plot")
    await user.type(screen.getByLabelText("Email address"), "viewer@example.com")
    await user.type(screen.getByLabelText("Correction details"), "The plot summary needs a correction.")
    await user.click(screen.getByRole("button", { name: "Submit correction" }))

    expect(screen.getByRole("heading", { name: "Thank you." })).toBeInTheDocument()
  })
})
