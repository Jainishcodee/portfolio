import { useRef, useState } from 'react'
import { ArrowUpRight, ArrowLeft, ArrowRight, LayoutGrid, Plus, X, Search } from 'lucide-react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { projects, type Project } from '../data/site'

function Preview({ project }: { project: Project }) {
  const art = project.image
  return (
    <div className={'preview ' + art} aria-hidden>
      {art === 'treasure-hunt' && <img loading="lazy" src="/projects/escape-room.webp" alt="" />}
      <img loading="lazy" src={'/projects/' + art + '.webp'} alt="" />
      {art === 'treasure-hunt' && <img loading="lazy" src="/projects/murder_mystery.webp" alt="" />}
      {art === 'olympia-2k26' && <img loading="lazy" src="/projects/logo.webp" alt="" />}
    </div>
  )
}

const featured = projects.filter((p) => p.image)

function Showcase({ open, browse }: { open: (p: Project) => void; browse: () => void }) {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const reduced = useReducedMotion()
  const dragged = useRef(false)
  const current = featured[index]
  function step(delta: number) {
    setDirection(delta)
    setIndex((i) => (i + delta + featured.length) % featured.length)
  }
  return (
    <section
      id="projects"
      className="cinema"
      aria-label="Selected projects"
      aria-roledescription="carousel"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') step(-1)
        if (e.key === 'ArrowRight') step(1)
      }}
    >
      <div className="cinema-top">
        <h2>Selected work</h2>
        <button onClick={browse}>
          <LayoutGrid size={17} />
          View all {projects.length} projects
        </button>
      </div>
      <div className="showcase">
        <button className="step" aria-label="Previous project" onClick={() => step(-1)}>
          <ArrowLeft />
        </button>
        <div className="frame">
          <AnimatePresence initial={false} custom={direction}>
            <motion.button
              key={current.title}
              custom={direction}
              aria-label={'View ' + current.title}
              variants={{
                enter: (d: number) => ({ x: d * 110 + '%', rotate: d * 6, opacity: 0 }),
                leave: (d: number) => ({ x: -d * 110 + '%', rotate: -d * 6, opacity: 0 }),
              }}
              initial="enter"
              animate={{ x: 0, rotate: 0, opacity: 1 }}
              exit="leave"
              transition={{ duration: reduced ? 0 : 0.56, ease: [0.22, 1, 0.36, 1] }}
              drag="x"
              onPointerDown={() => {
                dragged.current = false
              }}
              onDragStart={() => {
                dragged.current = true
              }}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.42}
              onDragEnd={(_, info) => {
                if (Math.abs(info.offset.x) > 50) step(info.offset.x < 0 ? 1 : -1)
              }}
              onClick={(e) => {
                if (!dragged.current || !e.detail) open(current)
              }}
            >
              <Preview project={current} />
            </motion.button>
          </AnimatePresence>
        </div>
        <button className="step" aria-label="Next project" onClick={() => step(1)}>
          <ArrowRight />
        </button>
      </div>
      <div className="caption" aria-live="polite">
        <span>
          {String(index + 1).padStart(2, '0')} / {String(featured.length).padStart(2, '0')}
        </span>
        <div key={current.title}>
          <h3>{current.title}</h3>
          <p>{current.blurb}</p>
        </div>
        <div className="cinema-links">
          {current.live && (
            <a href={current.live} target="_blank" rel="noreferrer">
              Live demo <ArrowUpRight size={17} />
            </a>
          )}
          <button onClick={() => open(current)}>
            Details <Plus size={17} />
          </button>
        </div>
      </div>
    </section>
  )
}

export function Projects() {
  const [expanded, setExpanded] = useState(false)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [selected, select] = useState<Project>()
  const dialog = useRef<HTMLDialogElement>(null)
  const matches = projects.filter(
    (p) =>
      (category === 'All' || category === p.category || (category === 'Live' && p.live)) &&
      [p.title, p.blurb, p.repo, ...p.stack]
        .join(' ')
        .toLowerCase()
        .includes(query.toLowerCase().trim()),
  )
  const open = (p: Project) => {
    select(p)
    dialog.current?.showModal()
  }
  const toggle = () => {
    setExpanded(!expanded)
    setQuery('')
    setCategory('All')
    requestAnimationFrame(() =>
      document.getElementById('projects')?.scrollIntoView({ behavior: 'instant' }),
    )
  }
  return (
    <>
      {!expanded ? (
        <Showcase open={open} browse={toggle} />
      ) : (
        <section className="wrap-site gallery" id="projects">
          <div className="gallery-head">
            <h2>
              All projects<span>.</span>
            </h2>
            <button onClick={toggle}>
              Show selected work <X size={18} />
            </button>
          </div>
          <div className="filters">
            {['All', 'Live', 'Web', 'Mobile', 'AI & Data', 'Tools'].map((c) => (
              <button key={c} aria-pressed={category === c} onClick={() => setCategory(c)}>
                {c}
              </button>
            ))}
            <label>
              <Search size={16} />
              <input
                aria-label="Search projects"
                type="search"
                placeholder="Search projects"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
          </div>
          <div className="cards">
            {matches
              .filter((p) => p.image)
              .map((p) => (
                <article key={p.title}>
                  <button className="case" onClick={() => open(p)}>
                    <Preview project={p} />
                    <span className="case-title">
                      {p.title}
                      <ArrowUpRight />
                    </span>
                  </button>
                  <p>{p.blurb}</p>
                  <div className="links">
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noreferrer">
                        <i />
                        Live demo <ArrowUpRight size={15} />
                      </a>
                    )}
                    <button onClick={() => open(p)}>Project details</button>
                  </div>
                </article>
              ))}
          </div>
          {matches
            .filter((p) => !p.image)
            .map((p) => (
              <button className="project-row" key={p.title} onClick={() => open(p)}>
                <b>{p.title}</b>
                <span>{p.category}</span>
                <ArrowUpRight size={20} />
              </button>
            ))}
          {!matches.length && (
            <p role="status">No matching projects. Try another category or keyword.</p>
          )}
        </section>
      )}
      <dialog
        ref={dialog}
        aria-labelledby="project-name"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close()
        }}
      >
        {selected && (
          <div className="detail">
            <button
              className="close"
              aria-label="Close project"
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
            {selected.image && <Preview project={selected} />}
            <div className="p-6 sm:p-9">
              <h3 id="project-name" className="mr-10 text-3xl font-bold">
                {selected.title}
              </h3>
              <p className="my-4">{selected.description || selected.blurb}</p>
              <p className="text-sm font-semibold">{selected.stack.join(' · ')}</p>
              <div className="actions">
                {selected.live && (
                  <a target="_blank" rel="noreferrer" href={selected.live}>
                    Live demo <ArrowUpRight size={16} />
                  </a>
                )}
                {selected.repo && (
                  <a target="_blank" rel="noreferrer" href={selected.repo}>
                    GitHub <ArrowUpRight size={16} />
                  </a>
                )}
                <a href="#contact" onClick={() => dialog.current?.close()}>
                  Discuss a project
                </a>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}
