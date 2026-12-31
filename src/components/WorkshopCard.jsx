export default function WorkshopCard({ workshop, onRegister }) {
  return (
    <article className="box lift h-100 d-flex flex-column overflow-hidden">
      <img className="card-photo ratio-wide" src={workshop.image} alt={workshop.name} />
      <div className="p-4 d-flex flex-column flex-grow-1">
        <span className="tag cat-business align-self-start"><i className="bi bi-clock me-1" />Duration: {workshop.duration}</span>
        <h3 className="mt-3">{workshop.name}</h3>
        <p>{workshop.description}</p>
        <button type="button" className="btn btn-coral w-100 mt-auto" onClick={() => onRegister(workshop.name)}>Register for Workshop</button>
      </div>
    </article>
  )
}
