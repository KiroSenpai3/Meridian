import { concepts, type Project, type Shot } from './data'

export const Frame = ({ shot, domain }: { shot: Shot; domain: string }) => (
  <div className="frame"><div className="bar" aria-hidden="true"><i /><i /><i /><span>{domain}</span></div><img src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} loading="lazy" /></div>
)

export const Devices = ({ p }: { p: Project }) => (
  <div className="devices"><Frame shot={p.home} domain={p.domain} /><div className="phone"><img src={p.phone.src} width={p.phone.width} height={p.phone.height} alt={p.phone.alt} loading="lazy" /></div></div>
)

export const Concepts = () => (
  <div className="concepts">{concepts.map((c, i) => (
    <figure key={c.name}>
      <div className="frame"><img src={c.src} width={c.width} height={c.height} alt={c.alt} loading="lazy" /></div>
      <figcaption><p className="label">Concept Design 0{i + 1}</p><h3>{c.name}</h3><p>{c.kind}</p></figcaption>
    </figure>))}
  </div>
)

const N = '#172D3B', S = '#C8E5D8'
const icons = [
  <><rect x="8" y="16" width="64" height="48" /><path d="M8 28H72" /><rect x="16" y="36" width="22" height="20" fill={S} /><path d="M46 38H64M46 46H64M46 54H58" /></>,
  <><path d="M10 14H70L48 40V66L32 58V40Z" fill={S} /><path d="M2 14H78M40 2V78" strokeWidth=".6" /></>,
  <><circle cx="20" cy="20" r="10" /><rect x="50" y="10" width="20" height="20" fill={S} /><rect x="30" y="50" width="20" height="20" fill={N} /><path d="M30 20H50M60 30V60H50M30 60H20V30" /></>,
  <><path d="M8 72H76M8 72V6" /><path d="M16 72V54H30V72M34 72V40H48V72" /><rect x="52" y="24" width="14" height="48" fill={S} /><path d="M10 44C30 40 50 24 72 8M62 8H72V18" /></>,
]
export const Icon = ({ i }: { i: number }) => <svg className="icon" viewBox="0 0 80 80" fill="none" stroke={N} strokeWidth="1.2" aria-hidden="true">{icons[i]}</svg>

const flow: [string, string][] = [
  ['Website form', 'M5 3H27V29H5ZM10 10H22M10 16H22M10 22H16'],
  ['Automation', 'M4 16H12M20 16H28M12 12H20V20H12ZM16 4V12M16 20V28'],
  ['CRM', 'M4 6H28M4 16H28M4 26H28M10 2V30'],
  ['Notification', 'M8 22V14a8 8 0 0 1 16 0V22L27 25H5ZM13 29H19'],
  ['Follow-up', 'M26 12A11 11 0 1 0 27 18M27 4V12H19'],
]
export const Flow = () => <>
  <ol className="flow">{flow.map(([n, d]) => <li key={n}><svg viewBox="0 0 32 32" fill="none" stroke={S} strokeWidth="1.5" aria-hidden="true"><path d={d} /></svg>{n}</li>)}</ol>
  <p className="flow-note">An example of a connected enquiry system. Each one is scoped to the business.</p>
</>
