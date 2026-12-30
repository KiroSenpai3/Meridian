import { useState, type ReactNode } from 'react'
import logo from './assets/meridian-primary.svg?raw'
import logoRev from './assets/meridian-reversed.svg?raw'
import Architecture from './Architecture'
import { Frame, Devices, Concepts, Icon, Flow } from './Visuals'
import EnquiryForm from './EnquiryForm'
import Book from './Book'
import WorkSlider from './WorkSlider'
import { offers, steps } from './offers'
import { Pains, Builds, BeforeAfter, SelfCheck, Faq, CafeDemo } from './Hospitality'
import { Link, usePath } from './router'
import { TAGLINE, why, projects, type Project } from './data'
import { EMAIL, INSTAGRAM } from './config'

const nav = [['/services', 'Services'], ['/work', 'Work'], ['/approach', 'Approach'], ['/about', 'About'], ['/contact', 'Contact']]
const Logo = ({ svg }: { svg: string }) => <span className="logo" dangerouslySetInnerHTML={{ __html: svg }} />

function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header>
      <Link to="/" onClick={close}><Logo svg={logo} /></Link>
      <button className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      <nav id="nav" className={open ? 'open' : ''}>
        {nav.filter(([to]) => to !== '/contact').map(([to, l]) => <Link key={to} to={to} onClick={close}>{l}</Link>)}
        <Link to="/contact" className="btn" onClick={close}>Book a call</Link>
      </nav>
    </header>
  )
}

function Section({ id, title, children, level = 2, tone = '' }: { id?: string; title: string; children: ReactNode; level?: 1 | 2; tone?: string }) {
  const H = `h${level}` as 'h1' | 'h2'
  return <section id={id} className={tone}><H>{title}</H>{children}</section>
}


const Offers = () => (
  <ul className="offers">
    {offers.map(o => (
      <li key={o.slug}><Link to={`/services/${o.slug}`}>
        <Icon i={o.icon} /><div><h3>{o.name}</h3><p>{o.line}</p></div><span aria-hidden="true">→</span>
      </Link></li>))}
  </ul>
)

function Home() {
  return <>
    <div className="hero">
      <div className="hero-copy">
        <p className="label">Made by MERIDIAN · Websites and digital systems</p>
        <h1>{TAGLINE}</h1>
        <p>We help cafés, restaurants, bars and other growing businesses get found and save time.</p>
        <div className="actions"><Link to="/contact" className="btn">Book a call</Link><Link to="/services" className="btn ghost">What we do</Link></div>
      </div>
      <Architecture />
    </div>
    <Section title="Three ways we help." tone="white"><Offers /></Section>
    <Section title="Selected work."><WorkSlider /></Section>
    <Cta />
  </>
}

function ServicesPage({ slug }: { slug: string }) {
  const o = offers.find(x => x.slug === slug)!
  return <>
    <div className="page-head">
      <h1>What we do.</h1>
      <nav className="switch" aria-label="Services">{offers.map(x => <Link key={x.slug} to={`/services/${x.slug}`} className={x.slug === slug ? 'on' : ''}>{x.name}</Link>)}</nav>
    </div>
    <section className="white">
      <h2>{o.line}</h2>
      <p className="intro">{o.forWho}</p>
      {o.groups.length > 0 && <div className="groups">{o.groups.map(([t, items]) => <div key={t}><h3>{t}</h3><ul className="ticks">{items.map(x => <li key={x}>{x}</li>)}</ul></div>)}</div>}
      {slug === 'cafes' && <Pains />}
    </section>
    {slug === 'websites' && <Section title="Websites we have built."><WorkSlider /></Section>}
    {slug === 'systems' && <Section title="How an enquiry moves." tone="dark"><Flow /></Section>}
    {slug === 'cafes' && <>
      <Section title="What we build for your place."><Builds /></Section>
      <Section title="One booking, two ways." tone="white"><BeforeAfter /></Section>
      <Section title="Do you need this?" tone="dark"><SelfCheck /></Section>
      <Section title="Try it as a guest." tone="white"><p className="intro">A concept café site. The brand and prices are made up.</p><Link to="/demo" className="btn">Open the demo</Link></Section>
    </>}
    <Section title="After launch."><p className="intro">Ongoing support is available for all of the above: maintenance, content updates, monitoring and improvements, where agreed.</p></Section>
    <Cta />
  </>
}

function ApproachPage() {
  return <>
    <Section level={1} title="From intention to implementation.">
      <p className="intro">Six steps. Here is what happens in each, what we need from you and what you get.</p>
      <ol className="timeline">
        {steps.map((s, i) => (
          <li key={s.n}>
            <span className="dot">{i + 1}</span>
            <h2>{s.n}</h2>
            <p>{s.what}</p>
            <dl><div><dt>From you</dt><dd>{s.you}</dd></div><div><dt>You get</dt><dd>{s.get}</dd></div></dl>
          </li>))}
      </ol>
    </Section>
    <Section title="Questions owners ask." tone="white"><Faq /></Section>
    <Cta />
  </>
}

function WorkPage() {
  return <>
    <Section level={1} title="Selected work." tone="white">
      {projects.map((p, i) => <Feature key={p.slug} p={p} i={i} />)}
      <div className="concept-block"><p className="label">Concept designs · Independent explorations</p><Concepts /></div>
    </Section>
    <Cta />
  </>
}

function About() {
  return <>
    <Section level={1} title="Where design meets engineering.">
      <p className="statement">A founder-led business built on one idea: if something won't make your work easier or help you grow, it doesn't belong in the project.</p>
    </Section>
    <Section title="Thoughtful by design. Purposeful by nature." tone="white"><ul className="why">{why.map(w => <li key={w}>{w}</li>)}</ul></Section>
    <Cta />
  </>
}

function Feature({ p, i }: { p: Project; i: number }) {
  return (
    <article className={'feature ' + p.slug}>
      <div className="feature-copy">
        <p className="label">0{i + 1} / {p.category} · Client project</p>
        <h3>{p.name}</h3>
        <p>{p.headline}</p>
        <Link className="more" to={`/work/${p.slug}`}>View Project<span className="sr">: {p.name}</span></Link>
      </div>
      <Link to={`/work/${p.slug}`} className="feature-art"><Devices p={p} /></Link>
    </article>
  )
}

const Cta = () => (
  <section className="dark cta">
    <h2>Let's make your busiest days easier.</h2>
    <p>Tell us how your place runs. We'll tell you what would help, and what you can skip.</p>
    <Link to="/contact" className="btn light">Book a call</Link>
  </section>
)

function Detail({ p }: { p: Project }) {
  return <>
    <section className="white">
      <p className="label">{p.category} · Client project</p>
      <h1>{p.headline}</h1>
      <p className="intro">{p.summary} <a className="more" href={p.url} target="_blank" rel="noopener noreferrer">Visit the live site</a></p>
      <div className={'feature-art big ' + p.slug}><Devices p={p} /></div>
      <ul className="chips">{p.tags.map(t => <li key={t}>{t}</li>)}</ul>
      <div className="gallery">{p.shots.map(s => <Frame key={s.src} shot={s} domain={p.domain} />)}</div>
    </section>
    <Cta />
  </>
}

export default function App() {
  const { path } = usePath()
  const clean = path.split('#')[0]
  const project = projects.find(p => clean === `/work/${p.slug}`)
  const offer = offers.find(o => clean === `/services/${o.slug}`)
  const page = clean === '/' ? <Home />
    : clean === '/services' ? <ServicesPage slug="websites" />
    : offer ? <ServicesPage slug={offer.slug} />
    : clean === '/approach' ? <ApproachPage />
    : clean === '/work' ? <WorkPage />
    : clean === '/work/concepts' ? <><Section level={1} title="Explorations in digital design." tone="white"><p className="intro">Independent design explorations. Not client projects.</p><Concepts /></Section><Cta /></>
    : clean === '/about' ? <About />
    : clean === '/demo' ? <><Section level={1} title="A café site that does some of the work." tone="white"><p className="intro">Concept Design. Marigold House is fictional and nothing here is sent.</p><CafeDemo /></Section><Cta /></>
    : clean === '/contact' ? <Section level={1} title="Start whichever way suits you."><div className="contact"><Book /><div><h2>Or write to us</h2><p className="intro">A few lines is enough.</p><EnquiryForm /></div></div></Section>
    : project ? <Detail p={project} />
    : <Section level={1} title="Page not found."><Link to="/" className="btn">Back to home</Link></Section>
  return <>
    <a className="skip" href="#main" onClick={e => { e.preventDefault(); document.getElementById('main')?.focus() }}>Skip to content</a>
    <Header />
    <main id="main" tabIndex={-1} key={clean}>{page}</main>
    <footer className="dark">
      <div><Logo svg={logoRev} /><p className="serif">{TAGLINE}</p></div>
      <nav aria-label="Footer">{nav.map(([to, l]) => <Link key={to} to={to}>{l}</Link>)}</nav>
      <nav aria-label="Services">{offers.map(o => <Link key={o.slug} to={`/services/${o.slug}`}>{o.name}</Link>)}</nav>
      <div>
        <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
        <p><a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Instagram @madebymeridian.in</a></p>
        <p>Made by MERIDIAN · madebymeridian.in</p>
        <p>© {new Date().getFullYear()} MERIDIAN</p>
      </div>
    </footer>
  </>
}
