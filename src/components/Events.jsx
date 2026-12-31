import { events } from '../data/eventsData.js'
import EventCard from './EventCard.jsx'

export default function Events({ savedIds, onToggleSave, onView }) {
  return (
    <section id="events" className="section">
      <div className="container">
        <div className="section-heading d-flex flex-wrap justify-content-between align-items-end gap-3">
          <div>
            <h2>Upcoming Events</h2>
            <p className="mb-0">Save your favourites to My Event Passport or view details to reserve a spot.</p>
          </div>
          <a className="fw-semibold text-purple text-decoration-none" href="#passport">
            <i className="bi bi-bookmarks me-2" />View My Event Passport ({savedIds.length})
          </a>
        </div>
        <div className="row g-4">
          {events.map((event) => (
            <div className="col-sm-6 col-lg-3" key={event.id}>
              <EventCard event={event} isSaved={savedIds.includes(event.id)} onToggleSave={onToggleSave} onView={onView} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
