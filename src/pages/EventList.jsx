import { Link } from 'react-router-dom'

function EventList({ events, loading, error }) {
  if (loading) {
    return <p className="status">Loading events...</p>
  }

  if (error) {
    return <p className="error">{error}</p>
  }

  if (events.length === 0) {
    return <p className="status">No events available.</p>
  }

  return (
    <section>
      <div className="page-heading">
        <h1>Upcoming Events</h1>
      </div>

      <div className="event-grid">
        {events.map((event) => (
          <article className="event-card" key={event.id}>
            <h3>{event.title}</h3>
            <p>{event.date}</p>
            <p>{event.location}</p>

            <Link to={`/events/${event.id}`} className="view-button">
              View Details
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}

export default EventList