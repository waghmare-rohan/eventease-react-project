import { useState } from 'react'
import { events, workshops } from '../data/eventsData.js'

// Returns an object holding one message for each invalid field
function validate(data) {
  const errors = {}
  const count = Number(data.participants)
  const isWorkshop = workshops.some((workshop) => workshop.name === data.item)
  const today = new Date().toLocaleDateString('en-CA') // YYYY-MM-DD

  if (!data.name.trim()) errors.name = 'Enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) errors.email = 'Enter a valid email address.'
  if (!/^(\+91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/.test(data.mobile.trim())) errors.mobile = 'Enter a valid 10-digit Indian mobile number.'
  if (!data.item) errors.item = 'Choose an event or workshop.'
  if (!data.date) errors.date = 'Choose a date.'
  else if (isWorkshop && data.date < today) errors.date = 'Choose today or a later date.'
  if (!Number.isInteger(count) || count < 1 || count > 10) errors.participants = 'Enter a whole number from 1 to 10.'
  return errors
}

// One labelled input with its error message
function Field({ label, name, errors, full, children }) {
  return (
    <div className={full ? 'col-12' : 'col-md-6'}>
      <label className="form-label small fw-semibold" htmlFor={name}>{label}</label>
      {children}
      {errors[name] && <div className="text-danger small mt-1" role="alert">{errors[name]}</div>}
    </div>
  )
}

export default function RegistrationForm({ formData, setFormData, withItem, onSubmit }) {
  const [errors, setErrors] = useState({})

  function handleChange(e) {
    const { name, value } = e.target
    setFormData(name === 'item' ? withItem(formData, value) : { ...formData, [name]: value })
    setErrors({ ...errors, [name]: '' })
  }

  function handleSubmit(e) {
    e.preventDefault()
    const newErrors = validate(formData)
    setErrors(newErrors)
    if (Object.keys(newErrors).length === 0) onSubmit(formData)
  }

  // Props shared by every input
  const bind = (name) => ({
    id: name,
    name,
    value: formData[name],
    onChange: handleChange,
    className: `${name === 'item' ? 'form-select' : 'form-control'} ${errors[name] ? 'is-invalid' : ''}`,
  })

  return (
    <>
      <div className="section-heading text-center">
        <h2>Reserve Your Spot</h2>
        <p>Complete the form to register your interest. This is a demonstration website.</p>
      </div>
      <form className="box panel p-3 p-md-4" onSubmit={handleSubmit} noValidate>
        <div className="row g-3">
          <Field label="Full Name *" name="name" errors={errors}>
            <input type="text" placeholder="Enter your full name" required {...bind('name')} />
          </Field>
          <Field label="Email Address *" name="email" errors={errors}>
            <input type="email" placeholder="you@college.edu" required {...bind('email')} />
          </Field>
          <Field label="Mobile Number *" name="mobile" errors={errors}>
            <input type="tel" placeholder="+91 98765 43210" required {...bind('mobile')} />
          </Field>
          <Field label="Select Event or Workshop *" name="item" errors={errors}>
            <select required {...bind('item')}>
              <option value="" disabled>Choose an event or workshop</option>
              <optgroup label="Upcoming Events">
                {events.map((event) => <option key={event.id} value={event.name}>{event.name} ({event.date})</option>)}
              </optgroup>
              <optgroup label="Featured Workshops">
                {workshops.map((w) => <option key={w.name} value={w.name}>{w.name} ({w.duration})</option>)}
              </optgroup>
            </select>
          </Field>
          <Field label="Preferred Date *" name="date" errors={errors}>
            <input type="date" required {...bind('date')} />
          </Field>
          <Field label="Number of Participants *" name="participants" errors={errors}>
            <input type="number" min="1" max="10" required {...bind('participants')} />
          </Field>
          <Field label="Additional Message" name="message" errors={errors} full>
            <textarea rows="3" placeholder="Any questions or accessibility needs?" {...bind('message')} />
          </Field>
        </div>
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mt-4">
          <p className="small mb-0">Fields marked with * are required.</p>
          <button type="submit" className="btn btn-purple">Submit Registration</button>
        </div>
      </form>
    </>
  )
}
