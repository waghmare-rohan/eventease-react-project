const socials = [['instagram', 'Instagram'], ['linkedin', 'LinkedIn'], ['globe', 'Community']]

export function SocialIcons() {
  // Placeholders: there are no real accounts yet, so they are not links
  return (
    <div className="d-flex gap-2 justify-content-center">
      {socials.map(([icon, label]) => (
        <span className="icon-box small-box" key={icon} title={`${label} (coming soon)`}>
          <i className={`bi bi-${icon}`} aria-label={`${label} coming soon`} />
        </span>
      ))}
    </div>
  )
}

export default function Contact() {
  return (
    <section id="contact" className="section tinted">
      <div className="container narrow-wide text-center">
        <div className="section-heading">
          <h2>Get in Touch</h2>
          <p>Have questions about upcoming events or student workshops? Reach out to the EventEase demo team anytime.</p>
        </div>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="box h-100 p-4">
              <span className="icon-box mb-3"><i className="bi bi-envelope" /></span>
              <h3>Email</h3>
              <a className="text-purple text-break" href="mailto:hello@eventease.demo">hello@eventease.demo</a>
            </div>
          </div>
          <div className="col-md-4">
            <div className="box h-100 p-4">
              <span className="icon-box mb-3"><i className="bi bi-geo-alt" /></span>
              <h3>Location</h3>
              <p className="mb-0">Pune, Maharashtra</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="box h-100 p-4">
              <span className="icon-box mb-3"><i className="bi bi-share" /></span>
              <h3>Social</h3>
              <SocialIcons />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
