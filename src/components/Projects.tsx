import { useRef, useState } from 'react'
import { ArrowUpRight, ArrowDown, X, Search } from 'lucide-react'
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
  return (
    <section className="wrap-site gallery" id="projects">
      <div className="gallery-head">
        <h2>
          {expanded ? 'All projects' : 'Selected work'}
          <span>.</span>
        </h2>
        <button
          onClick={() => {
            setExpanded(!expanded)
            setQuery('')
            setCategory('All')
          }}
        >
          {expanded ? 'Show selected work' : 'View all ' + projects.length + ' projects'}{' '}
          {expanded ? <X size={18} /> : <ArrowDown size={18} />}
        </button>
      </div>
      {expanded && (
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
      )}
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
      {expanded &&
        matches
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
      {!expanded && (
        <a className="archive" href="#projects" onClick={() => setExpanded(true)}>
          Browse all {projects.length} projects ↑
        </a>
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
    </section>
  )
}
