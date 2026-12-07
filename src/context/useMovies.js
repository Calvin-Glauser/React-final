import { useContext } from "react"
import { MovieContext } from "./movieContext"

export function useMovies() {
  const context = useContext(MovieContext)
  if (!context) throw new Error("useMovies must be used inside MovieProvider")
  return context
}
