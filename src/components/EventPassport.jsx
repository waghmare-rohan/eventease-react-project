import { events } from '../data/eventsData.js'

export default function EventPassport({ savedIds, onRemove }) {
  const savedEvents = events.filter((event) => savedIds.includes(event.id))

  return (
    <section id="passport" className="section">
      <div className="container narrow-wide">
        <div className="box panel p-3 p-md-4">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
            <div className="d-flex align-items-center gap-3">
              <span className="icon-box filled"><i className="bi bi-wallet2" /></span>
              <div>
                <h2 className="h4 mb-0">My Event Passport <span className="count" role="status">{savedEvents.length}</span></h2>
                <p className="small mb-0">Your personal list of saved upcoming events.</p>
              </div>
            </div>
            <p className="small fw-semibold text-purple mb-0">Your next experience is just one step away!</p>
          </div>
          {savedEvents.length === 0 ? (
            <div className="box text-center p-4">
              <i className="bi bi-bookmark-plus fs-1 text-purple" />
              <h3>No saved events yet</h3>
              <p className="small">Click the bookmark icon on any event in Upcoming Events to keep it in your Event Passport.</p>
              <a className="btn btn-purple btn-sm" href="#events">Browse Upcoming Events</a>
            </div>
          ) : (
            savedEvents.map((event) => (
              <div className="box d-flex flex-wrap align-items-center gap-3 p-3 mb-2" key={event.id}>
                <img className="thumb" src={event.image} alt="" />
                <div className="flex-grow-1">
                  <h3 className="h6 mb-1">{event.name}</h3>
                  <p className="small mb-0">{event.date}, {event.location}, {event.price}</p>
                </div>
                <button type="button" className="btn btn-outline-danger btn-sm" onClick={() => onRemove(event.id)}>Remove</button>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  )
}
