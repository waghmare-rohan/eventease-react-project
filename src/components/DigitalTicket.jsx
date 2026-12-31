export default function DigitalTicket({ ticket, onReset }) {
  // "2027-01-15" becomes "15 January 2027"
  const date = new Date(`${ticket.date}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
  const details = [
    ['Attendee Name', ticket.name.trim()],
    ['Sample Ticket Number', ticket.number],
    ['Selected Event or Workshop', ticket.item],
    ['Event Date', date],
  ]

  return (
    <div className="box ticket overflow-hidden" role="status">
      <div className="ticket-head d-flex flex-wrap justify-content-between align-items-center gap-2 p-4">
        <span className="brand text-white"><i className="bi bi-ticket-perforated me-2" />EventEase Digital Ticket</span>
        <span className="badge rounded-pill text-bg-success"><i className="bi bi-check-circle me-1" />Registration Successful</span>
      </div>
      <div className="row g-3 p-4">
        {details.map(([label, value]) => (
          <div className="col-sm-6" key={label}>
            <p className="small text-muted-dark mb-1">{label}</p>
            <p className="fw-semibold mb-0 text-break">{value}</p>
          </div>
        ))}
      </div>
      <div className="border-top ticket-cut p-4 text-center">
        <p className="small">This is a sample visual ticket for demonstration purposes only.</p>
        <button type="button" className="btn btn-purple" onClick={onReset}>Register Another</button>
      </div>
    </div>
  )
}
