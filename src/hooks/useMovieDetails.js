import { useEffect, useState } from "react"

const API_KEY = "2026b80f"

export default function useMovieDetails(imdbID) {
  const [details, setDetails] = useState({ director: "", loading: false, error: null })

  useEffect(() => {
    if (!imdbID) return

    const controller = new AbortController()

    async function loadDirector() {
      setDetails({ director: "", loading: true, error: null })

      try {
        const url = new URL("https://www.omdbapi.com/")
        url.search = new URLSearchParams({ i: imdbID, apikey: API_KEY })
        const response = await fetch(url, { signal: controller.signal })
        if (!response.ok) throw new Error("Could not load director.")

        const data = await response.json()
        if (data.Response === "False") throw new Error(data.Error || "Could not load director.")

        setDetails({ director: data.Director || "Unknown", loading: false, error: null })
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setDetails({
            director: "Unknown",
            loading: false,
            error: requestError.message || "Could not load director.",
          })
        }
      }
    }

    loadDirector()
    return () => controller.abort()
  }, [imdbID])

  return details
}
