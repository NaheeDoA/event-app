import { Link, useParams } from 'react-router-dom'

function EventDetail({ events, loading }) {
  const { id } = useParams()

  if (loading) {
    return <p className="status">Loading event...</p>
  }

  const event = events.find((item) => item.id === id)

  if (!event) {
    return (
      <section>
        <h2>Event not found</h2>
        <Link to="/">Back to Events</Link>
      </section>
    )
  }

  return (
    <section className="detail-card">
      <h1>{event.title}</h1>
      <p><strong>Date:</strong> {event.date}</p>
      <p><strong>Location:</strong> {event.location}</p>
      <p><strong>Description:</strong></p>
      <p>{event.description}</p>

      <Link to="/" className="view-button">
        Back to Events
      </Link>
    </section>
  )
}

export default EventDetail