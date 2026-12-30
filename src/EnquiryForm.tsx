import { useState, type FormEvent } from 'react'
import { ENDPOINT, EMAIL } from './config'

const helpOptions = ['A website', 'Online menu and QR codes', 'Table or event bookings', 'Follow-ups and automation', 'Ongoing support', 'Not sure yet']
const fields = [
  { n: 'name', l: 'Name', req: true, ac: 'name' },
  { n: 'business', l: 'Business name', ac: 'organization' },
  { n: 'email', l: 'Email', req: true, type: 'email', ac: 'email' },
  { n: 'phone', l: 'Phone number', type: 'tel', ac: 'tel' },
  { n: 'service', l: 'What do you need help with?', options: helpOptions, wide: true },
  { n: 'description', l: 'Tell us about your place', req: true, area: true },
]

export default function EnquiryForm() {
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed' | 'offline'>('idle')

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    const errs: Record<string, string> = {}
    for (const f of fields) if (f.req && !data[f.n]?.trim()) errs[f.n] = `Enter ${(f.n === 'description' ? 'a few lines about your place' : f.l.toLowerCase())}.`
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errs.email = 'Enter a valid email address.'
    if (data.phone && !/^[+()\d\s-]{7,20}$/.test(data.phone)) errs.phone = 'Enter a valid phone number.'
    setErrors(errs)
    const first = Object.keys(errs)[0]
    if (first) { (form.elements.namedItem(first) as HTMLElement).focus(); return }
    if (data.company_fax) return
    if (!ENDPOINT) {
      const body = fields.map(f => `${f.l}: ${data[f.n] || '-'}`).join('\n')
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Enquiry: ' + data.business || data.name)}&body=${encodeURIComponent(body)}`
      setState('offline'); return
    }
    setState('sending')
    try {
      const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(data), signal: AbortSignal.timeout(15000) })
      if (!res.ok || (await res.json()).ok !== true) throw new Error('not saved')
      form.reset(); setState('sent')
    } catch { setState('failed') }
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      {fields.map(f => {
        const p = { id: f.n, name: f.n, autoComplete: f.ac, 'aria-invalid': !!errors[f.n], 'aria-describedby': errors[f.n] ? f.n + '-err' : undefined, required: f.req }
        return (
          <div key={f.n} className={f.area || f.wide ? 'field wide' : 'field'}>
            <label htmlFor={f.n}>{f.l}{!f.req && <em> (optional)</em>}</label>
            {f.options ? <select {...p} defaultValue=""><option value="" disabled>Select</option>{f.options.map(o => <option key={o}>{o}</option>)}</select>
              : f.area ? <textarea {...p} rows={5} /> : <input {...p} type={f.type || 'text'} />}
            {errors[f.n] && <p className="err" id={f.n + '-err'}>{errors[f.n]}</p>}
          </div>)
      })}
      <input className="hp" name="company_fax" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="wide">
        <button className="btn" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send enquiry'}</button>
        <p className="status" role="status">
          {state === 'sent' && 'Thank you. Your enquiry has been sent.'}
          {state === 'failed' && `Your enquiry could not be sent. Please try again or email ${EMAIL}.`}
          {state === 'offline' && `Your email app should open with the enquiry filled in. Press send there to deliver it. If nothing opens, email ${EMAIL}.`}
        </p>
      </div>
    </form>
  )
}
