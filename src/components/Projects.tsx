import { AnimatePresence, motion } from 'motion/react'
import { useMemo, useState } from 'react'
import { categoryColor, projects } from '../data/site'
import type { Project } from '../data/site'
import { Card, ExternalIcon, GithubIcon, Heading, Reveal, Section, Tag } from './primitives'

const CATEGORIES = ['All', 'Web', 'Mobile', 'AI / Data', 'Desktop'] as const
type Category = (typeof CATEGORIES)[number]

/* ------------------------------------------------------------------ */
/* Featured card                                                       */
/* ------------------------------------------------------------------ */

function FeaturedCard({ project, wide }: { project: Project; wide?: boolean }) {
  return (
    <Card as="a" href={project.repo ?? project.live ?? '#'} offset={categoryColor[project.category]}>
      <div className="flex h-full flex-col">
        <div className="flex items-start justify-between gap-4">
          <span className="rounded-pill border border-ink/25 px-3.5 py-1.5 text-[13px] font-semibold">
            {project.category} · {project.year}
          </span>
          <span className="grid size-9 shrink-0 place-items-center rounded-pill border border-ink/20 transition-colors duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-cream">
            <ExternalIcon />
          </span>
        </div>

        <h3 className="headline mt-6 text-3xl md:text-4xl">{project.title}</h3>
        <p className="mt-3 text-lg leading-relaxed text-ink/75">{project.description}</p>

        <ul className={`mt-5 space-y-2.5 ${wide ? 'md:columns-2 md:gap-8 md:space-y-0' : ''}`}>
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-3 leading-relaxed break-inside-avoid text-ink/70">
              <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-peri" />
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-2 border-t border-ink/15 pt-6 max-md:mt-7 md:mt-8">
          {project.stack.map((s) => (
            <Tag key={s}>{s}</Tag>
          ))}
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
    <div className="border-b border-ink/15">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="group grid w-full grid-cols-12 items-center gap-3 py-5 text-left"
      >
        <span className="col-span-2 text-sm font-semibold text-ink/40 md:col-span-1">
          {String(index + 1).padStart(2, '0')}
        </span>

        <span className="col-span-9 text-xl font-bold transition-colors duration-200 group-hover:text-peri md:col-span-4 md:text-2xl">
          {project.title}
        </span>

        <span className="col-span-1 col-start-12 row-start-1 justify-self-end md:col-start-12 md:row-start-1">
          <span
            className={`grid size-8 place-items-center rounded-pill border border-ink/20 text-lg transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              open ? 'rotate-45 border-ink bg-ink text-cream' : ''
            }`}
          >
            +
          </span>
        </span>

        <span className="col-span-10 col-start-3 text-ink/65 md:col-span-5 md:col-start-6 md:row-start-1">
          {project.blurb}
        </span>

        <span className="col-span-2 hidden justify-self-end text-sm font-medium text-ink/40 md:col-start-11 md:row-start-1 md:block">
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
            <div className="grid grid-cols-12 gap-4 pb-8">
              <div className="col-span-12 md:col-span-7 md:col-start-2">
                <p className="leading-relaxed text-ink/75">{project.description}</p>
                <ul className="mt-4 space-y-2.5">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex gap-3 leading-relaxed text-ink/70">
                      <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-peri" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-12 flex flex-col items-start gap-5 md:col-span-3 md:col-start-10">
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <Tag key={s}>{s}</Tag>
                  ))}
                </div>
                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-pill border border-ink px-5 py-2.5 text-sm font-semibold transition-colors duration-300 hover:bg-ink hover:text-cream"
                  >
                    <GithubIcon className="size-4" />
                    Source
                  </a>
                )}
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
  const filtered = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  )

  return (
    <Section id="projects" className="border-t border-ink/15">
      <Heading
        badge="Projects"
        title="Featured work"
        action={
          <a
            href="https://github.com/Jainishcodee?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-pill border border-ink px-6 py-3 font-semibold transition-colors duration-300 hover:bg-ink hover:text-cream"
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

      {/* Full index */}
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
                      ? 'border-ink bg-ink text-cream'
                      : 'border-ink/25 text-ink/70 hover:border-ink hover:text-ink'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="border-t border-ink/15">
            {filtered.map((p, i) => (
              <ProjectRow key={p.slug} project={p} index={i} />
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
