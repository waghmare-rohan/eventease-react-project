import { SocialIcons } from './Contact.jsx'

const links = [['Home', 'home'], ['About', 'about'], ['Events', 'events'], ['Workshops', 'workshops'], ['Register Now', 'register']]

export default function Footer() {
  return (
    <footer className="footer py-5">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-6">
            <a className="brand text-white text-decoration-none" href="#home"><i className="bi bi-ticket-perforated me-2" />EventEase</a>
            <p className="small mt-3">A simple event discovery and workshop registration platform for students, graduates, and lifelong learners.</p>
          </div>
          <div className="col-sm-6 col-md-3">
            <h3>Quick Links</h3>
            <ul className="list-unstyled small">
              {links.map(([label, id]) => <li className="mb-2" key={id}><a href={`#${id}`}>{label}</a></li>)}
            </ul>
          </div>
          <div className="col-sm-6 col-md-3">
            <h3>Contact</h3>
            <p className="small mb-1">hello@eventease.demo</p>
            <p className="small">Pune, Maharashtra</p>
            <div className="d-flex"><SocialIcons /></div>
          </div>
        </div>
        <div className="d-flex flex-wrap justify-content-between gap-2 border-top border-secondary pt-4 mt-3 small">
          <span>© 2027 EventEase. All rights reserved.</span>
          <span>Demonstration Project • React &amp; Bootstrap 5 Friendly</span>
        </div>
      </div>
    </footer>
  )
}
