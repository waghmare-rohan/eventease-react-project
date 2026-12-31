export default function EventCard({ event, isSaved, onToggleSave, onView }) {
  return (
    <article className="box lift h-100 d-flex flex-column overflow-hidden">
      <img className="card-photo ratio-standard" src={event.image} alt={event.name} />
      <div className="p-3 d-flex flex-column flex-grow-1">
        <div className="d-flex justify-content-between align-items-start gap-2">
          <div>
            <span className={`tag cat-${event.category.toLowerCase()}`}>{event.category}</span>
            <h3 className="mt-2">{event.name}</h3>
          </div>
          <button type="button" className="bookmark" onClick={() => onToggleSave(event.id)} aria-pressed={isSaved}
            aria-label={`${isSaved ? 'Remove' : 'Save'} ${event.name}`}>
            <i className={`bi ${isSaved ? 'bi-bookmark-fill' : 'bi-bookmark'}`} />
          </button>
        </div>
        <p className="small mb-1"><i className="bi bi-calendar3 me-2" />{event.date}</p>
        <p className="small"><i className="bi bi-geo-alt me-2" />{event.location}</p>
        <div className="mt-auto pt-3 border-top d-flex flex-wrap justify-content-between align-items-center gap-2">
          <span className="price">{event.price}</span>
          <button type="button" className="btn btn-purple btn-sm" onClick={() => onView(event)}>View Details</button>
        </div>
      </div>
    </article>
  )
}
