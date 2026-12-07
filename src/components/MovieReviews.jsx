import { useState } from "react"
import { validateReview } from "../utils/reviews"

const initialReview = { name: "", rating: "", text: "" }

export default function MovieReviews({ movie }) {
  const [reviews, setReviews] = useState(() => {
    try {
      const storedReviews = JSON.parse(localStorage.getItem(`notflix-reviews-${movie.imdbID}`))
      return Array.isArray(storedReviews) ? storedReviews : []
    } catch {
      return []
    }
  })
  const [form, setForm] = useState(initialReview)
  const [errors, setErrors] = useState({})

  function updateField(event) {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
    setErrors((currentErrors) => ({ ...currentErrors, [name]: undefined }))
  }

  function submitReview(event) {
    event.preventDefault()
    const nextErrors = validateReview(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const nextReview = {
      id: Date.now(),
      name: form.name.trim(),
      rating: Number(form.rating),
      text: form.text.trim(),
    }
    const nextReviews = [nextReview, ...reviews]
    setReviews(nextReviews)
    localStorage.setItem(`notflix-reviews-${movie.imdbID}`, JSON.stringify(nextReviews))
    setForm(initialReview)
  }

  const averageRating = reviews.length
    ? (reviews.reduce((total, review) => total + review.rating, 0) / reviews.length).toFixed(1)
    : null

  return (
    <section className="movie-reviews" aria-labelledby="review-heading">
      <div className="review-heading-row">
        <div>
          <p className="browse-kicker">Community</p>
          <h2 id="review-heading">Leave a review</h2>
        </div>
        {averageRating && <p className="review-average">{averageRating} average</p>}
      </div>

      <form className="review-form" onSubmit={submitReview} noValidate>
        <label htmlFor="review-name">Name</label>
        <input id="review-name" name="name" value={form.name} onChange={updateField} />
        {errors.name && <p className="field-error" role="alert">{errors.name}</p>}

        <label htmlFor="review-rating">Rating</label>
        <select id="review-rating" name="rating" value={form.rating} onChange={updateField}>
          <option value="">Choose a rating</option>
          <option value="1">1 star</option>
          <option value="2">2 stars</option>
          <option value="3">3 stars</option>
          <option value="4">4 stars</option>
          <option value="5">5 stars</option>
        </select>
        {errors.rating && <p className="field-error" role="alert">{errors.rating}</p>}

        <label htmlFor="review-text">Review</label>
        <textarea id="review-text" name="text" rows="4" value={form.text} onChange={updateField} />
        {errors.text && <p className="field-error" role="alert">{errors.text}</p>}

        <button type="submit" className="primary-action">Post review</button>
      </form>

      <div className="review-list" aria-label="Submitted reviews">
        {reviews.length === 0 ? (
          <p className="search-message">No reviews yet. Start the conversation.</p>
        ) : reviews.map((review) => (
          <article className="review-card" key={review.id}>
            <div className="review-card-header">
              <h3>{review.name}</h3>
              <span>{review.rating}/5</span>
            </div>
            <p>{review.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
