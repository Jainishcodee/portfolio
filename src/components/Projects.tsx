import { AnimatePresence, motion } from 'motion/react'
import { useMemo, useState } from 'react'
import { categoryColor, projects } from '../data/site'
import type { Project } from '../data/site'
import {
  Card,
  ExternalIcon,
  GithubIcon,
  Heading,
  ProjectThumb,
  Reveal,
  Section,
  Tag,
} from './primitives'

const CATEGORIES = ['All', 'Web', 'Mobile', 'AI / Data', 'Desktop'] as const
type Category = (typeof CATEGORIES)[number]

/** Link priority: a live demo beats source, which beats nothing. */
function primaryLink(p: Project) {
  return p.live ?? p.repo ?? '#'
}

/* ------------------------------------------------------------------ */
/* Featured card — image on top, content below                         */
/* ------------------------------------------------------------------ */

function FeaturedCard({ project, wide }: { project: Project; wide?: boolean }) {
  return (
    <Card as="a" href={primaryLink(project)} offset={categoryColor[project.category]} padded={false}>
      <div className="flex h-full flex-col">
        {/* Thumbnail */}
        <div className="relative overflow-hidden rounded-t-card border-b border-frame">
          <ProjectThumb project={project} />

          <span className="absolute top-4 left-4 rounded-pill border border-content/20 bg-surface/90 px-3.5 py-1.5 text-[13px] font-semibold backdrop-blur-sm">
            {project.category} · {project.year}
          </span>
          {project.live && (
            <span className="absolute top-4 right-4 flex items-center gap-1.5 rounded-pill bg-content px-3.5 py-1.5 text-[13px] font-semibold text-surface">
              <span aria-hidden className="size-1.5 rounded-full bg-lime" />
              Live
            </span>
          )}
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col p-7 md:p-9">
          <div className="flex items-start justify-between gap-4">
            <h3 className="headline text-3xl md:text-4xl">{project.title}</h3>
            <span className="grid size-9 shrink-0 place-items-center rounded-pill border border-content/20 transition-colors duration-300 group-hover:border-content group-hover:bg-content group-hover:text-surface">
              <ExternalIcon />
            </span>
          </div>

          <p className="mt-3 text-lg leading-relaxed text-content/75">{project.description}</p>

          <ul className={`mt-5 space-y-2.5 ${wide ? 'md:columns-2 md:gap-8 md:space-y-0' : ''}`}>
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3 leading-relaxed break-inside-avoid text-content/70">
                <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-peri" />
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap gap-2 border-t border-content/15 pt-6 max-md:mt-7 md:mt-8">
            {project.stack.map((s) => (
              <Tag key={s}>{s}</Tag>
            ))}
          </div>
        </div>
      </div>
    </Card>
  )
}

/* ------------------------------------------------------------------ */
/* Expandable index row                                                */
/* ------------------------------------------------------------------ */

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-b border-content/15">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="group grid w-full grid-cols-12 items-center gap-3 py-5 text-left"
      >
        <span className="col-span-2 text-sm font-semibold text-content/40 md:col-span-1">
          {String(index + 1).padStart(2, '0')}
        </span>

        <span className="col-span-9 text-xl font-bold transition-colors duration-200 group-hover:text-peri md:col-span-4 md:text-2xl">
          {project.title}
        </span>

        <span className="col-span-1 col-start-12 row-start-1 justify-self-end md:col-start-12 md:row-start-1">
          <span
            className={`grid size-8 place-items-center rounded-pill border border-content/20 text-lg transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              open ? 'rotate-45 border-content bg-content text-surface' : ''
            }`}
          >
            +
          </span>
        </span>

        <span className="col-span-10 col-start-3 text-content/65 md:col-span-5 md:col-start-6 md:row-start-1">
          {project.blurb}
        </span>

        <span className="col-span-2 hidden justify-self-end text-sm font-medium text-content/40 md:col-span-1 md:col-start-11 md:row-start-1 md:block">
          {project.year}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-12 gap-6 pb-8 md:gap-8">
              {/* Thumbnail */}
              <div className="group col-span-12 overflow-hidden rounded-card border border-frame md:col-span-5 md:col-start-2">
                <ProjectThumb project={project} />
              </div>

              <div className="col-span-12 md:col-span-5 md:col-start-7">
                <p className="leading-relaxed text-content/75">{project.description}</p>
                <ul className="mt-4 space-y-2.5">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex gap-3 leading-relaxed text-content/70">
                      <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-peri" />
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <Tag key={s}>{s}</Tag>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-pill border border-content bg-content px-5 py-2.5 text-sm font-semibold text-surface transition-colors duration-300 hover:bg-transparent hover:text-content"
                    >
                      <ExternalIcon className="size-4" />
                      Live demo
                    </a>
                  )}
                  {project.repo && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-pill border border-content px-5 py-2.5 text-sm font-semibold transition-colors duration-300 hover:bg-content hover:text-surface"
                    >
                      <GithubIcon className="size-4" />
                      Source
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ------------------------------------------------------------------ */

export function Projects() {
  const [filter, setFilter] = useState<Category>('All')

  const featured = useMemo(() => projects.filter((p) => p.featured), [])
  // The index lists everything NOT already promoted to a featured card, so the
  // two sections never duplicate. When nothing is left over, it hides itself.
  const rest = useMemo(() => projects.filter((p) => !p.featured), [])
  const filtered = useMemo(
    () => (filter === 'All' ? rest : rest.filter((p) => p.category === filter)),
    [filter, rest],
  )

  return (
    <Section id="projects" className="border-t border-content/10">
      <Heading
        badge="Projects"
        title="Featured work"
        action={
          <a
            href="https://github.com/Jainishcodee?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-pill border border-content px-6 py-3 font-semibold transition-colors duration-300 hover:bg-content hover:text-surface"
          >
            <GithubIcon className="size-4" />
            View GitHub
          </a>
        }
      />

      {/* First featured project gets the full width, the rest pair up. */}
      <div className="grid gap-6 md:grid-cols-2">
        {featured.map((p, i) => (
          <Reveal
            key={p.slug}
            delay={(i % 2) * 0.06}
            className={i === 0 ? 'md:col-span-2' : undefined}
          >
            <FeaturedCard project={p} wide={i === 0} />
          </Reveal>
        ))}
      </div>

      {/* Full index — only shown when there are projects beyond the featured set. */}
      {rest.length > 0 && (
        <div className="mt-20 md:mt-28">
          <Reveal>
            <div className="mb-8 flex flex-wrap items-center justify-between gap-5">
              <h3 className="headline text-4xl md:text-5xl">Everything else</h3>

              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((c) => (
                  <button
                    key={c}
                    onClick={() => setFilter(c)}
                    className={`rounded-pill border px-4 py-2 text-sm font-semibold transition-colors duration-300 ${
                      filter === c
                        ? 'border-content bg-content text-surface'
                        : 'border-content/25 text-content/70 hover:border-content hover:text-content'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="border-t border-content/15">
              {filtered.map((p, i) => (
                <ProjectRow key={p.slug} project={p} index={i} />
              ))}
            </div>
          </Reveal>
        </div>
      )}
    </Section>
  )
}
