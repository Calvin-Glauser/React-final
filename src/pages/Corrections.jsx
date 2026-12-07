import { useState } from "react"

const initialForm = {
  title: "",
  year: "",
  correctionType: "",
  email: "",
  details: "",
}

function validateForm(form) {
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

export default function Corrections() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function updateField(event) {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
    if (errors[name]) {
      setErrors((currentErrors) => ({ ...currentErrors, [name]: undefined }))
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateForm(form)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true)
    }
  }

  if (submitted) {
    return (
      <main className="form-page">
        <section className="form-success" role="status">
          <p className="browse-kicker">Correction received</p>
          <h1>Thank you.</h1>
          <p>Our review log for “{form.title.trim()}” has been recorded for this session.</p>
          <button
            type="button"
            className="action-button"
            onClick={() => {
              setForm(initialForm)
              setSubmitted(false)
            }}
          >
            Submit another correction
          </button>
        </section>
      </main>
    )
  }

  return (
    <main className="form-page">
      <section className="correction-form-panel">
        <div className="form-heading">
          <p className="browse-kicker">Catalog feedback</p>
          <h1>Report a correction.</h1>
          <p>Tell us what needs to change in a movie listing.</p>
        </div>

        <form className="correction-form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="title">Movie title</label>
          <input id="title" name="title" value={form.title} onChange={updateField} />
          {errors.title && <p className="field-error" role="alert">{errors.title}</p>}

          <label htmlFor="year">Release year</label>
          <input id="year" name="year" inputMode="numeric" value={form.year} onChange={updateField} />
          {errors.year && <p className="field-error" role="alert">{errors.year}</p>}

          <label htmlFor="correctionType">Correction type</label>
          <select id="correctionType" name="correctionType" value={form.correctionType} onChange={updateField}>
            <option value="">Choose one</option>
            <option value="poster">Poster</option>
            <option value="title">Title</option>
            <option value="year">Release year</option>
            <option value="cast">Cast or crew</option>
            <option value="plot">Plot</option>
          </select>
          {errors.correctionType && <p className="field-error" role="alert">{errors.correctionType}</p>}

          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" value={form.email} onChange={updateField} />
          {errors.email && <p className="field-error" role="alert">{errors.email}</p>}

          <label htmlFor="details">Correction details</label>
          <textarea id="details" name="details" rows="5" value={form.details} onChange={updateField} />
          {errors.details && <p className="field-error" role="alert">{errors.details}</p>}

          <button type="submit" className="primary-action">Submit correction</button>
        </form>
      </section>
    </main>
  )
}
