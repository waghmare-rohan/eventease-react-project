export default function EventDetailsModal({ event, isSaved, onToggleSave, onRegister, onClose }) {
  return (
    <>
      <div className="modal d-block" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabIndex="-1"
        onClick={(e) => e.target === e.currentTarget && onClose()}
        onKeyDown={(e) => e.key === 'Escape' && onClose()}>
        <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
          <div className="modal-content overflow-hidden">
            <button type="button" className="btn-close modal-x" onClick={onClose} aria-label="Close event details" autoFocus />
            <div className="modal-body p-0">
              <img className="card-photo ratio-wide" src={event.image} alt={event.name} />
              <div className="p-4">
                <div className="d-flex justify-content-between">
                  <span className={`tag cat-${event.category.toLowerCase()}`}>{event.category}</span>
                  <span className="price">{event.price}</span>
                </div>
                <h3 id="modal-title" className="mt-3">{event.name}</h3>
                <p>{event.description}</p>
                <p className="small mb-1"><i className="bi bi-calendar3 me-2" />{event.date}</p>
                <p className="small mb-0"><i className="bi bi-geo-alt me-2" />{event.location}</p>
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-outline-purple" onClick={() => onToggleSave(event.id)}>
                <i className={`bi me-2 ${isSaved ? 'bi-bookmark-fill' : 'bi-bookmark'}`} />{isSaved ? 'Saved' : 'Save Event'}
              </button>
              <button type="button" className="btn btn-coral" onClick={() => onRegister(event.name)}>Register Now</button>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop show" />
    </>
  )
}
