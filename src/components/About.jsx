export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="row align-items-center g-4 g-lg-5">
          <div className="col-lg-6">
            <img className="photo ratio-standard" src="/images/image_2.png" alt="Participants collaborating around laptops at a workshop table" />
          </div>
          <div className="col-lg-6">
            <h2>Bringing People Together Through Experiences</h2>
            <p className="lead">EventEase makes it easier to discover meaningful events and practical workshops. Whether you want to learn something new, grow professionally, or explore your interests, find an experience that matches your goals.</p>
            <a className="btn btn-outline-purple" href="#workshops">Browse Featured Workshops <i className="bi bi-arrow-right ms-1" /></a>
          </div>
        </div>
      </div>
    </section>
  )
}
