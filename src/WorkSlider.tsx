import { useRef } from 'react'
import { projects, concepts } from './data'
import { Link } from './router'

const slides = [
  ...projects.map(p => ({ to: `/work/${p.slug}`, img: p.home, name: p.name, kind: `Client project · ${p.category}` })),
  ...concepts.map(c => ({ to: '/work/concepts', img: c, name: c.name, kind: `Concept Design · ${c.kind}` })),
]

export default function WorkSlider() {
  const track = useRef<HTMLUListElement>(null)
  const move = (d: number) => {
    const el = track.current!
    el.scrollBy({ left: d * (el.firstElementChild!.clientWidth + 20), behavior: 'smooth' })
  }
  return (
    <div className="slider">
      <ul ref={track} tabIndex={0} aria-label="Work, scrolls sideways">
        {slides.map(s => (
          <li key={s.name}>
            <Link to={s.to}>
              <img src={s.img.src} width={s.img.width} height={s.img.height} alt={s.img.alt} loading="lazy" />
              <b>{s.name}</b><span>{s.kind}</span>
            </Link>
          </li>))}
      </ul>
      <div className="arrows">
        <button onClick={() => move(-1)} aria-label="Previous work">←</button>
        <button onClick={() => move(1)} aria-label="Next work">→</button>
        <Link to="/work" className="more">See all work</Link>
      </div>
    </div>
  )
}
