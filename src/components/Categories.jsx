const categories = [
  ['Technology', 'code-slash', 'Developer meetups, web frameworks, and practical coding sessions.'],
  ['Business', 'graph-up-arrow', 'Digital marketing, startup growth, and leadership seminars.'],
  ['Education', 'mortarboard', 'Career guidance, interview prep, and mentorship talks for students.'],
  ['Creative', 'camera', 'Photography, visual storytelling, and hands-on design workshops.'],
]

export default function Categories() {
  return (
    <section id="categories" className="section tinted">
      <div className="container">
        <div className="section-heading text-center">
          <h2>Explore Events by Category</h2>
          <p>Pick a track that fits your curiosity, from hands-on coding meetups to creative studio sessions.</p>
        </div>
        <div className="row g-4">
          {categories.map(([title, icon, text]) => (
            <div className="col-sm-6 col-lg-3" key={title}>
              <article className="box lift h-100 p-4">
                <span className={`icon-box mb-3 cat-${title.toLowerCase()}`}><i className={`bi bi-${icon}`} /></span>
                <h3>{title}</h3>
                <p className="small text-muted-dark mb-0">{text}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
