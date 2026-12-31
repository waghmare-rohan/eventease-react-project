const highlights = [
  ['calendar-event', 'Upcoming Events'],
  ['award', 'Expert-Led Workshops'],
  ['people', 'Learn & Connect'],
]

export default function Hero() {
  return (
    <section id="home" className="section tinted">
      <div className="container">
        <div className="row align-items-center g-4 g-lg-5">
          <div className="col-lg-6">
            <h1 className="display-title">Discover Events That Inspire You</h1>
            <p className="lead">Explore exciting events, learn new skills, and connect with people who share your interests.</p>
            <div className="d-flex flex-wrap gap-3 my-4">
              <a className="btn btn-purple" href="#events"><i className="bi bi-compass me-2" />Explore Events</a>
              <a className="btn btn-coral" href="#register">Register Now</a>
            </div>
            <div className="row g-2">
              {highlights.map(([icon, text]) => (
                <div className="col-sm-4" key={text}>
                  <div className="box h-100 p-3 d-flex align-items-center gap-2 small fw-semibold">
                    <i className={`bi bi-${icon} fs-5 text-purple`} />{text}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="col-lg-6">
            <img className="photo ratio-wide" src="/images/image_1.png" alt="Students and young professionals networking at an EventEase tech workshop" />
          </div>
        </div>
      </div>
    </section>
  )
}
