import { useState } from 'react'
import { MapPin, Phone, CheckCircle2, AlertCircle } from 'lucide-react'
import PageLayout from '../components/common/PageLayout'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import { firm, services } from '../data/content'

const initialData = { name: '', email: '', phone: '', service: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialData)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Please enter a valid email address.'
    if (!/^[+0-9][0-9\s-]{9,15}$/.test(form.phone)) next.phone = 'Please enter a valid phone number.'
    if (!form.service) next.service = 'Please select a service.'
    if (!form.message.trim()) next.message = 'Please enter a brief message.'
    return next
  }

  const submit = (event) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length === 0) {
      setStatus('success')
      setForm(initialData)
    } else {
      setStatus('error')
    }
  }

  const update = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value })
    setErrors({ ...errors, [event.target.name]: '' })
  }

  return (
    <PageLayout title="Contact Us" description="Contact Gunwant Patil & Associates in New Usmanpura, Chhatrapati Sambhajinagar.">
      <section className="page-hero"><Container><p className="eyebrow eyebrow--light">Contact Us</p><h1>Office location and contact details.</h1></Container></section>
      <section className="section"><Container><div className="contact-grid"><div className="contact-form-wrap"><SectionHeading eyebrow="Send an Enquiry" title="How may we assist?" />{status === 'success' && <div className="form-status form-status--success"><CheckCircle2 size={19} /><span>Thank you. This is a frontend demo confirmation only; no enquiry was transmitted.</span></div>}{status === 'error' && <div className="form-status form-status--error"><AlertCircle size={19} /><span>Please review the highlighted fields.</span></div>}<form onSubmit={submit} noValidate>
        <div className="field-row"><label>Name<input name="name" value={form.name} onChange={update} aria-invalid={!!errors.name} placeholder="Your name" />{errors.name && <span className="field-error">{errors.name}</span>}</label><label>Email<input name="email" type="email" value={form.email} onChange={update} aria-invalid={!!errors.email} placeholder="you@example.com" />{errors.email && <span className="field-error">{errors.email}</span>}</label></div>
        <div className="field-row"><label>Phone<input name="phone" type="tel" value={form.phone} onChange={update} aria-invalid={!!errors.phone} placeholder="+91" />{errors.phone && <span className="field-error">{errors.phone}</span>}</label><label>Service<select name="service" value={form.service} onChange={update} aria-invalid={!!errors.service}><option value="">Select a service</option>{services.map((service) => <option key={service.id}>{service.title}</option>)}</select>{errors.service && <span className="field-error">{errors.service}</span>}</label></div>
        <label>Message<textarea name="message" rows="5" value={form.message} onChange={update} aria-invalid={!!errors.message} placeholder="Briefly describe your requirement" />{errors.message && <span className="field-error">{errors.message}</span>}</label>
        <p className="form-note">Frontend-only form: the information entered here is not sent or stored.</p>
        <button className="button button--primary" type="submit">Submit Enquiry</button>
      </form></div><aside className="contact-details"><SectionHeading eyebrow="Office" title="Visit or call" /><div className="contact-detail"><MapPin /><div><h3>Address</h3><p>{firm.address}</p></div></div><div className="contact-detail"><Phone /><div><h3>Phone</h3><a href={`tel:${firm.phoneHref}`}>{firm.phone}</a></div></div><p className="map-disclaimer">Map pin uses the supplied listing coordinates; the exact office entrance has not been independently verified.</p><a className="directions-link" href={firm.directionsUrl} target="_blank" rel="noreferrer">Get Google Maps Directions</a></aside></div></Container></section>
      <section className="map-section"><iframe title="Map showing the supplied business listing coordinates in New Usmanpura" src={firm.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /><p className="map-caption">Supplied business listing location: {firm.coordinates.latitude}, {firm.coordinates.longitude}. This is not independently verified as the office entrance.</p></section>
    </PageLayout>
  )
}
