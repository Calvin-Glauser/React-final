export function validateForm(form) {
  const errors = {}

  if (!form.title.trim()) errors.title = "Enter the movie title."
  if (!/^\d{4}$/.test(form.year)) errors.year = "Enter a four digit year."
  if (!form.correctionType) errors.correctionType = "Choose a correction type."
  if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = "Enter a valid email address."
  if (form.details.trim().length < 20) {
    errors.details = "Describe the correction in at least 20 characters."
  }

  return errors
}
