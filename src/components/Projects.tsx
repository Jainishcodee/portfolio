import { useMemo, useState } from 'react'
import {
  categoryColor,
  projectFolders,
  projects,
  type Project,
  type ProjectCategory,
} from '../data/site'
import { MacFolderCard } from './MacFolderCard'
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

/** Link priority: a live demo beats source, which beats nothing. */
function primaryLink(p: Project) {
  return p.live ?? p.repo ?? '#'
}

/* ------------------------------------------------------------------ */
/* Featured card — image on top, content below                         */
/* ------------------------------------------------------------------ */

function FeaturedCard({ project, wide }: { project: Project; wide?: boolean }) {
  return (
    <Card
      as="a"
      href={primaryLink(project)}
      offset={categoryColor[project.category] || 'bg-peri'}
      padded={false}
    >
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
/* Main Projects Component                                            */
/* ------------------------------------------------------------------ */

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | 'All'>('Website')

  // Filter projects by active category
  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects
    return projects.filter((p) => p.category === activeCategory)
  }, [activeCategory])

  const currentFolder = projectFolders.find((f) => f.id === activeCategory)

  return (
    <Section id="projects" className="border-t border-content/10">
      {/* Clean default Section Header */}
      <Heading
        badge="Projects"
        title="Featured work"
        intro="Selected projects organized into domain folders. Hover or tap any folder to inspect and filter repository files."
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

      {/* ------------------------------------------------------------------ */}
      {/* Three macOS Category Folders: Website, Mobile App, AI Related      */}
      {/* ------------------------------------------------------------------ */}
      <div className="grid gap-6 md:grid-cols-3">
        {projectFolders.map((folder, idx) => {
          const folderProjects = projects.filter((p) => p.category === folder.id)
          const isCurrentActive = activeCategory === folder.id

          return (
            <Reveal key={folder.id} delay={idx * 0.08}>
              <MacFolderCard
                category={folder.id}
                name={folder.name}
                path={folder.path}
                badge={folder.badge}
                description={folder.description}
                projects={folderProjects}
                isActive={isCurrentActive}
                accentColor={folder.accentColor}
                onSelect={(cat) => setActiveCategory(cat)}
              />
            </Reveal>
          )
        })}
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Filtered Project Cards Showcase                                    */}
      {/* ------------------------------------------------------------------ */}
      <div id="project-showcase" className="mt-16 md:mt-24">
        <Reveal>
          <div className="mb-10 flex flex-wrap items-center justify-between gap-5 border-b border-content/15 pb-6">
            <div>
              <div className="flex items-center gap-2">
                <span
                  className="size-2 rounded-full"
                  style={{ backgroundColor: currentFolder?.accentColor || '#7385e9' }}
                />
                <span className="text-sm font-semibold tracking-wide text-content/60">
                  {activeCategory === 'All' ? 'All Repositories' : `${activeCategory} Folder`}
                </span>
              </div>
              <h3 className="headline mt-2 text-3xl md:text-5xl">
                {activeCategory === 'All' ? 'All Projects' : currentFolder?.name}
              </h3>
              <p className="mt-2 text-base text-content/70">
                {activeCategory === 'All'
                  ? 'Showing all repositories across web, mobile, and artificial intelligence.'
                  : currentFolder?.description}
              </p>
            </div>

            {/* Quick Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {projectFolders.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setActiveCategory(f.id)}
                  className={`rounded-pill border px-4 py-2 text-sm font-semibold transition-colors duration-300 ${
                    activeCategory === f.id
                      ? 'border-content bg-content text-surface'
                      : 'border-content/25 text-content/70 hover:border-content hover:text-content'
                  }`}
                >
                  {f.name} ({projects.filter((p) => p.category === f.id).length})
                </button>
              ))}
              <button
                onClick={() => setActiveCategory('All')}
                className={`rounded-pill border px-4 py-2 text-sm font-semibold transition-colors duration-300 ${
                  activeCategory === 'All'
                    ? 'border-content bg-content text-surface'
                    : 'border-content/25 text-content/70 hover:border-content hover:text-content'
                }`}
              >
                All ({projects.length})
              </button>
            </div>
          </div>
        </Reveal>

        {/* Project Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {filteredProjects.map((p, i) => (
            <Reveal
              key={p.slug}
              delay={(i % 2) * 0.06}
              className={i === 0 ? 'md:col-span-2' : undefined}
            >
              <FeaturedCard project={p} wide={i === 0} />
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
