import { useEffect, useRef, useState } from 'react'
import { events } from './data/eventsData.js'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Categories from './components/Categories.jsx'
import Events from './components/Events.jsx'
import Workshops from './components/Workshops.jsx'
import EventPassport from './components/EventPassport.jsx'
import WhyChooseUs from './components/WhyChooseUs.jsx'
import RegistrationForm from './components/RegistrationForm.jsx'
import DigitalTicket from './components/DigitalTicket.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import EventDetailsModal from './components/EventDetailsModal.jsx'

const STORAGE_KEY = 'eventease_passport_ids'
const emptyForm = { name: '', email: '', mobile: '', item: '', date: '', participants: '1', message: '' }

// Read saved IDs, ignoring broken data and unknown or repeated IDs
function loadSavedIds() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (!Array.isArray(stored)) return []
    return events.map((event) => event.id).filter((id) => stored.includes(id))
  } catch {
    return []
  }
}

export default function App() {
  const [savedIds, setSavedIds] = useState(loadSavedIds)
  const [selectedEvent, setSelectedEvent] = useState(null) // event shown in the modal
  const [formData, setFormData] = useState(emptyForm)
  const [ticket, setTicket] = useState(null)
  const registerRef = useRef(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds))
    } catch {
      // Storage is blocked: the passport still works until refresh
    }
  }, [savedIds])

  function toggleSave(id) {
    if (savedIds.includes(id)) {
      setSavedIds(savedIds.filter((savedId) => savedId !== id))
    } else {
      setSavedIds([...savedIds, id])
    }
  }

  // Set the chosen event/workshop and keep the date correct
  function withItem(data, itemName) {
    if (data.item === itemName) return data
    const newEvent = events.find((event) => event.name === itemName)
    const oldEvent = events.find((event) => event.name === data.item)
    let date = data.date
    if (newEvent) date = newEvent.isoDate
    else if (oldEvent) date = '' // don't carry an event date to a workshop
    return { ...data, item: itemName, date }
  }

  function registerFor(itemName) {
    setFormData(withItem(formData, itemName))
    setTicket(null)
    setSelectedEvent(null)
    registerRef.current.scrollIntoView({ behavior: 'smooth' })
  }

  function handleSubmit(data) {
    const number = Math.floor(1000 + Math.random() * 9000)
    setTicket({ ...data, number: `EE-2027-${number}` })
  }

  function registerAnother() {
    setFormData(emptyForm)
    setTicket(null)
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Categories />
        <Events savedIds={savedIds} onToggleSave={toggleSave} onView={setSelectedEvent} />
        <Workshops onRegister={registerFor} />
        <EventPassport savedIds={savedIds} onRemove={toggleSave} />
        <WhyChooseUs />
        <section id="register" ref={registerRef} className="section">
          <div className="container narrow">
            {ticket ? (
              <DigitalTicket ticket={ticket} onReset={registerAnother} />
            ) : (
              <RegistrationForm formData={formData} setFormData={setFormData} withItem={withItem} onSubmit={handleSubmit} />
            )}
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
      {selectedEvent && (
        <EventDetailsModal
          event={selectedEvent}
          isSaved={savedIds.includes(selectedEvent.id)}
          onToggleSave={toggleSave}
          onRegister={registerFor}
          onClose={() => setSelectedEvent(null)}
        />
      )}
    </>
  )
}
