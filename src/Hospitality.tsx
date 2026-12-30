import { useState, type FormEvent } from 'react'
import { Link } from './router'

const pains = [
  ['“Can you send the menu?”', 'A menu page you can share as one link, or as a QR code on the table.'],
  ['“Table for six at 8?”', 'Booking requests land in one list, not across DMs, calls and chats.'],
  ['“Are you open today?”', 'Hours, location and directions in one tap.'],
  ['“Do you do private parties?”', 'An event form that asks for date, headcount and budget up front.'],
]
export const Pains = () => (
  <ul className="pains">{pains.map(([q, a]) => <li key={q}><p className="bubble">{q}</p><p className="answer">{a}</p></li>)}</ul>
)

const builds = [
  ['Menu you control', 'Change a price or mark a dish sold out from a simple sheet.'],
  ['Table QR codes', 'Guests scan and see the current menu. No reprinting for every change.'],
  ['Booking requests', 'Date, time and party size arrive complete, ready to confirm.'],
  ['Events and parties', 'Serious enquiries arrive with the details you need to quote.'],
  ['One-tap contact', 'Call, message and directions buttons that work on a phone.'],
  ['Follow-ups', 'Acknowledgements and reminders, so nobody is left waiting. Scoped as automation.'],
]
export const Builds = () => <>
  <ul className="builds">{builds.map(([t, d], i) => <li key={t}><span className="num">0{i + 1}</span><h3>{t}</h3><p>{d}</p></li>)}</ul>
  <p className="note">You don't need all of it. We start with what saves you the most work.</p>
</>

const days = [
  { t: 'Without a system', c: 'before', s: ['A message arrives while you are busy', 'Someone has to remember to reply', 'Details go back and forth', 'The booking lives in one person’s phone'] },
  { t: 'With one', c: 'after', s: ['The guest fills in date, time and group size', 'You get one complete request', 'The guest gets an acknowledgement', 'It sits in a list your team can see'] },
]
export const BeforeAfter = () => (
  <div className="compare">{days.map(d => <div key={d.c} className={d.c}><h3>{d.t}</h3><ol>{d.s.map(x => <li key={x}>{x}</li>)}</ol></div>)}</div>
)

const checks: [string, string][] = [
  ['Do guests often ask you to send the menu?', 'an online menu'],
  ['Have you ever missed or double-booked a table?', 'booking requests in one place'],
  ['Are your hours or menu out of date anywhere online?', 'one up-to-date home for your details'],
  ['Do party enquiries take many messages to sort out?', 'an event enquiry form'],
  ['Does follow-up depend on someone remembering?', 'automated follow-ups'],
]
export function SelfCheck() {
  const [on, setOn] = useState<number[]>([])
  const picks = checks.filter((_, i) => on.includes(i)).map(c => c[1])
  return (
    <div className="check">
      <fieldset><legend className="sr">Tick what applies to your business</legend>
        {checks.map(([q], i) => <label key={q}><input type="checkbox" checked={on.includes(i)} onChange={() => setOn(on.includes(i) ? on.filter(x => x !== i) : [...on, i])} /><span>{q}</span></label>)}
      </fieldset>
      <div className="result" role="status">
        {picks.length === 0 ? <p>Tick what sounds like your week.</p> : <>
          <p className="label">Where we would start</p>
          <ul>{picks.map(p => <li key={p}>{p}</li>)}</ul>
          <Link to="/contact" className="btn light">Talk it through</Link>
        </>}
      </div>
    </div>
  )
}

const faqs = [
  ['I already have Instagram. Why a website?', 'Keep it. Instagram is good for showing your place. A website keeps your menu, hours and booking requests where people can find them without scrolling or waiting for a reply.'],
  ['I’m on delivery and listing apps. Is this instead?', 'No. Those can stay. Your website is the place you control.'],
  ['Can I update the menu myself?', 'Yes, if we build it that way. We set it up and show you how.'],
  ['Will it bring me more customers?', 'Nobody can honestly promise that. It makes you easier to find, understand and contact.'],
  ['What does it cost?', 'It depends on what you need. We scope it after a short call and quote before any work starts.'],
]
export const Faq = () => <div className="faq">{faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>

const menu: Record<string, [string, string][]> = {
  Coffee: [['Flat white', '₹220'], ['Pour over', '₹260'], ['Cold brew', '₹240']],
  Kitchen: [['Sourdough toast', '₹280'], ['Mushroom melt', '₹340'], ['Basque cheesecake', '₹320']],
  Bar: [['Coffee negroni', '₹480'], ['Kokum spritz', '₹420'], ['House lager', '₹300']],
}
export function CafeDemo() {
  const [tab, setTab] = useState('Coffee')
  const [req, setReq] = useState<Record<string, string> | null>(null)
  const submit = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); setReq(Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>) }
  return (
    <div className="demo">
      <div className="guest">
        <p className="label">What your guest sees</p>
        <div className="demo-head"><h3>Marigold House</h3><span>Coffee · Kitchen · Bar</span></div>
        <div className="tabs" role="group" aria-label="Menu section">{Object.keys(menu).map(k => <button key={k} aria-pressed={tab === k} onClick={() => setTab(k)}>{k}</button>)}</div>
        <ul className="menu-list">{menu[tab].map(([n, p]) => <li key={n}><span>{n}</span><span>{p}</span></li>)}</ul>
        <form onSubmit={submit}>
          <h4>Request a table</h4>
          <label>Your name<input name="guest" required /></label>
          <label>Date<input name="date" type="date" required /></label>
          <label>Time<input name="time" type="time" required /></label>
          <label>Guests<input name="size" type="number" min="1" max="40" defaultValue="2" required /></label>
          <button className="btn">Try a booking request</button>
        </form>
      </div>
      <div className="owner" role="status">
        <p className="label">What you would see</p>
        {req ? <div className="ticket"><b>New table request</b><p>{req.guest} · {req.size} guests</p><p>{req.date} at {req.time}</p><p className="note">Demo only. Nothing was sent or stored.</p></div>
          : <p>Send a test request and it appears here.</p>}
      </div>
    </div>
  )
}
