export function validateReview(review) {
  const errors = {}

  if (!review.name.trim()) errors.name = "Enter your name."
  if (!/^([1-5])$/.test(review.rating)) errors.rating = "Choose a rating from 1 to 5."
  if (review.text.trim().length < 10) {
    errors.text = "Write at least 10 characters."
  }

  return errors
}
