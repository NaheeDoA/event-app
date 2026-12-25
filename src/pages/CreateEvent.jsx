import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function CreateEvent({ addEvent }) {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    title: '',
    date: '',
    location: '',
    description: ''
  })

  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }))
  }

  const validate = () => {
    const newErrors = {}

    if (!formData.title.trim()) {
      newErrors.title = 'Event title is required'
    }

    if (!formData.date) {
      newErrors.date = 'Event date is required'
    } else if (formData.date < new Date().toLocaleDateString('en-CA')) {
      newErrors.date = 'Choose today or a future date'
    }

    if (!formData.location.trim()) {
      newErrors.location = 'Location is required'
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required'
    }

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!validate()) {
      return
    }

    const newEvent = {
      ...formData,
      id: `new-${Date.now()}`
    }

    addEvent(newEvent)
    navigate('/')
  }

  return (
    <section className="form-section">
      <h1>Create New Event</h1>

      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="title">Event Title</label>
        <input
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter event title"
        />
        {errors.title && <p className="error">{errors.title}</p>}

        <label htmlFor="date">Event Date</label>
        <input
          id="date"
          name="date"
          type="date"
          min={new Date().toLocaleDateString('en-CA')}
          value={formData.date}
          onChange={handleChange}
        />
        {errors.date && <p className="error">{errors.date}</p>}

        <label htmlFor="location">Location</label>
        <input
          id="location"
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="Enter event location"
        />
        {errors.location && <p className="error">{errors.location}</p>}

        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe your event"
          rows="5"
        />
        {errors.description && (
          <p className="error">{errors.description}</p>
        )}

        <button type="submit">Create Event</button>
      </form>
    </section>
  )
}

export default CreateEvent