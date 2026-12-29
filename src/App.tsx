import { useState, type ReactNode } from 'react'
import logo from './assets/meridian-primary.svg?raw'
import logoRev from './assets/meridian-reversed.svg?raw'
import Architecture from './Architecture'
import { Frame, Devices, Concepts, Icon, Flow } from './Visuals'
import EnquiryForm from './EnquiryForm'
import { Link, usePath } from './router'
import { TAGLINE, services, process, why, projects, concepts, type Project } from './data'
import { EMAIL, INSTAGRAM } from './config'

const nav = [['/work', 'Work'], ['/services', 'Services'], ['/#approach', 'Approach'], ['/about', 'About'], ['/contact', 'Contact']]
const Logo = ({ svg }: { svg: string }) => <span className="logo" dangerouslySetInnerHTML={{ __html: svg }} />

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header>
      <Link to="/" onClick={() => setOpen(false)}><Logo svg={logo} /></Link>
      <button className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      <nav id="nav" className={open ? 'open' : ''}>
        {nav.map(([to, l]) => <Link key={to} to={to} onClick={() => setOpen(false)}>{l}</Link>)}
        <Link to="/contact" className="btn" onClick={() => setOpen(false)}>Start a Project</Link>
      </nav>
    </header>
  )
}

function Section({ id, title, children, level = 2, tone = '' }: { id?: string; title: string; children: ReactNode; level?: 1 | 2; tone?: string }) {
  const H = `h${level}` as 'h1' | 'h2'
  return <section id={id} className={tone}><H>{title}</H>{children}</section>
}

function Services({ full = false }) {
  return (
    <ol className="services">
      {services.map((s, i) => (
        <li key={s.id} id={full ? s.id : undefined}>
          <Icon i={i} />
          <h3>{s.name}</h3>
          <p>{s.blurb}</p>
          {full ? <><ul className="chips">{s.items.map(x => <li key={x}>{x}</li>)}</ul>{s.note && <p className="note">{s.note}</p>}</>
            : <Link className="more" to={`/services#${s.id}`}>Explore<span className="sr"> {s.name}</span></Link>}
        </li>))}
    </ol>
  )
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

function ConceptStrip() {
  return (
    <div className="strip">
      {concepts.map(c => (
        <Link key={c.name} to="/work/concepts" className="tile">
          <img src={c.src} alt={c.alt} loading="lazy" />
          <span><b>{c.name}</b> Concept Design</span>
        </Link>))}
    </div>
  )
}

const Work = () => <>
  {projects.map((p, i) => <Feature key={p.slug} p={p} i={i} />)}
  <div className="concept-block"><p className="label">03 / Selected concepts · Independent design explorations</p><ConceptStrip /></div>
</>

const Approach = () => (
  <Section id="approach" title="From intention to implementation.">
    <ol className="steps">{process.map(([n, d], i) => <li key={n}><span className="num">0{i + 1}</span><h3>{n}</h3><p>{d}</p></li>)}</ol>
  </Section>
)

const Cta = () => (
  <section className="dark cta">
    <h2>Have a project in mind?</h2>
    <p>Tell us what you're building, where you want to go and how we can help.</p>
    <Link to="/contact" className="btn light">Start a Project</Link>
  </section>
)

function Home() {
  return <>
    <div className="hero">
      <div className="hero-copy">
        <p className="label">Strategy / Design / Development / Automation</p>
        <h1>{TAGLINE}</h1>
        <p>Websites, lead systems and automation for growing businesses.</p>
        <div className="actions"><Link to="/contact" className="btn">Start a Project</Link><Link to="/work" className="btn ghost">Explore Our Work</Link></div>
      </div>
      <Architecture />
    </div>
    <Section title="Selected work." tone="white"><Work /></Section>
    <Section title="Digital foundations. Connected systems."><Services /></Section>
    <Section title="Connect every interaction." tone="dark"><Flow /></Section>
    <Approach />
    <Cta />
  </>
}

function About() {
  return <>
    <Section level={1} title="Where design meets engineering.">
      <p className="statement">A founder-led business built on one idea: digital experiences should be as purposeful as the businesses they represent.</p>
    </Section>
    <Section title="Thoughtful by design. Purposeful by nature." tone="white"><ul className="why">{why.map(w => <li key={w}>{w}</li>)}</ul></Section>
    <Cta />
  </>
}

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
  const page = clean === '/' ? <Home />
    : clean === '/services' ? <><Section level={1} title="Digital foundations. Connected systems."><Services full /></Section><Cta /></>
    : clean === '/work' ? <><Section level={1} title="Selected work." tone="white"><Work /></Section><Cta /></>
    : clean === '/work/concepts' ? <><Section level={1} title="Explorations in digital design." tone="white"><p className="intro">Independent design explorations. Not client projects.</p><Concepts /></Section><Cta /></>
    : clean === '/about' ? <About />
    : clean === '/contact' ? <Section level={1} title="Have a project in mind?"><p className="intro">Tell us what you're building, where you want to go and how we can help.</p><p className="intro">Or write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p><EnquiryForm /></Section>
    : project ? <Detail p={project} />
    : <Section level={1} title="Page not found."><Link to="/" className="btn">Back to home</Link></Section>
  return <>
    <a className="skip" href="#main" onClick={e => { e.preventDefault(); document.getElementById('main')?.focus() }}>Skip to content</a>
    <Header />
    <main id="main" tabIndex={-1} key={clean}>{page}</main>
    <footer className="dark">
      <div><Logo svg={logoRev} /><p className="serif">{TAGLINE}</p></div>
      <nav aria-label="Footer">{nav.map(([to, l]) => <Link key={to} to={to}>{l}</Link>)}</nav>
      <nav aria-label="Services">{services.map(s => <Link key={s.id} to={`/services#${s.id}`}>{s.name}</Link>)}</nav>
      <div>
        <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
        <p><a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Instagram @madebymeridian.in</a></p>
        <p>© {new Date().getFullYear()} MERIDIAN</p>
      </div>
    </footer>
  </>
}
