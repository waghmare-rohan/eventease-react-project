import { workshops } from '../data/eventsData.js'
import WorkshopCard from './WorkshopCard.jsx'

export default function Workshops({ onRegister }) {
  return (
    <section id="workshops" className="section tinted">
      <div className="container">
        <div className="section-heading text-center">
          <h2>Learn Something New</h2>
          <p>Practical, beginner-friendly workshops designed to help you build real skills in just a few hours.</p>
        </div>
        <div className="row g-4">
          {workshops.map((workshop) => (
            <div className="col-md-6 col-lg-4" key={workshop.name}>
              <WorkshopCard workshop={workshop} onRegister={onRegister} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
