import { useEffect, useState } from 'react'
import { Routes, Route, Outlet } from 'react-router-dom'
import Navbar from './components/Navbar'
import EventList from './pages/EventList'
import EventDetail from './pages/EventDetail'
import CreateEvent from './pages/CreateEvent'
import About from './pages/About'
import NotFound from './pages/NotFound'

function Layout() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Outlet />
      </main>
    </>
  )
}

function App() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')


useEffect(() => {
  const loadEvents = async () => {
    try {
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/posts'
      )

      if (!response.ok) {
        throw new Error('Failed to load events')
      }

      const data = await response.json()

      const eventTitles = [
        'Web Development Workshop',
        'Introduction to React Development',
        'JavaScript Programming Seminar',
        'UI/UX Design Conference',
        'Artificial Intelligence Workshop',
        'Cybersecurity Awareness Event',
        'Database Management Training',
        'Mobile App Development',
        'Cloud Computing Seminar',
        'Software Engineering Conference',
        'Data Science Workshop',
        'Technology Innovation Summit'
      ]

      const eventDescriptions = [
        'Join us to learn modern web development techniques and build interactive websites.',
        'Explore React fundamentals and learn how to create reusable components.',
        'Improve your JavaScript skills through practical examples and programming exercises.',
        'Discover modern user interface and user experience design principles.',
        'Learn about artificial intelligence and its applications in everyday life.',
        'Understand online security threats and learn how to protect digital information.',
        'Explore database concepts, data organization, and SQL fundamentals.',
        'Learn how to develop mobile applications for different platforms.',
        'Discover cloud computing services and their role in modern technology.',
        'Explore software development practices, methodologies, and industry trends.',
        'Learn how to analyze data and discover useful information from datasets.',
        'Discover new technologies and creative solutions for future challenges.'
      ]

      const locations = [
        'Addis Convention Center',
        'Ethiopian Skylight Hotel',
        'Millennium Hall',
        'Science Museum',
        'Sheraton Addis',
        'National Theatre',
        'University Conference Hall',
        'Hilton Addis Ababa',
        'Friendship Park',
        'Bole Conference Center',
        'Africa Hall',
        'UNECA Conference Center'
      ]

      const eventData = data.slice(0, 12).map((item, index) => ({
        id: String(item.id),
        title: eventTitles[index],
        date: `2027-01-${String((item.id % 28) + 1).padStart(2, '0')}`,
        location: locations[index],
        description: eventDescriptions[index]
      }))

      setEvents(eventData)

    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  loadEvents()
}, [])


  const addEvent = (newEvent) => {
    setEvents((previousEvents) => [
      newEvent,
      ...previousEvents
    ])
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          path="/"
          element={
            <EventList
              events={events}
              loading={loading}
              error={error}
            />
          }
        />

        <Route
          path="/events/:id"
          element={<EventDetail events={events} loading={loading} />}
        />

        <Route
          path="/create"
          element={<CreateEvent addEvent={addEvent} />}
        />

        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App