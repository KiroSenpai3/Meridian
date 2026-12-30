import { BOOKING_URL, EMAIL, WHATSAPP } from './config'
import { hashMode } from './router'

export default function Book() {
  return (
    <div className="book">
      <h2>Book a call</h2>
      <p>Pick a time that suits you. Bring your questions; no preparation needed.</p>
      <div className="actions">
        <a className="btn" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Open the calendar</a>
        {WHATSAPP && <a className="btn ghost" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer">WhatsApp us</a>}
        <a className="btn ghost" href={`mailto:${EMAIL}`}>Email us</a>
      </div>
      {!hashMode && <iframe title="Book a call with MERIDIAN" src={BOOKING_URL} loading="lazy" />}
    </div>
  )
}
