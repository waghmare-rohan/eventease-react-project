const reasons = [
  ['globe-americas', 'Discover Easily', 'Find events that match your interests.'],
  ['book', 'Learn & Grow', 'Participate in practical workshops.'],
  ['people', 'Connect with People', 'Meet people with similar interests.'],
  ['lightning-charge', 'Simple Registration', 'Register for events without unnecessary steps.'],
]

export default function WhyChooseUs() {
  return (
    <section className="section tinted">
      <div className="container">
        <h2 className="section-heading text-center">Why Choose EventEase?</h2>
        <div className="row g-4">
          {reasons.map(([icon, title, text]) => (
            <div className="col-sm-6 col-lg-3" key={title}>
              <article className="box lift h-100 p-4">
                <span className="icon-box mb-3"><i className={`bi bi-${icon}`} /></span>
                <h3>{title}</h3>
                <p className="small mb-0">{text}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
