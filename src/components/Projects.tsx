import { useMemo, useState } from 'react'
import {
  categoryColor,
  projectFolders,
  projects,
  type Project,
  type ProjectCategory,
} from '../data/site'
import { MacFinderDialog } from './MacFinderDialog'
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
import { Laptop, Maximize2, Sparkles } from 'lucide-react'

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
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | 'All' | 'Featured'>(
    'Website',
  )
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Top featured projects for showcase below the Finder
  const topFeatured = useMemo(() => projects.filter((p) => p.featured), [])

  const handleSelectFolder = (cat: ProjectCategory) => {
    setActiveCategory(cat)
  }

  const handleOpenModal = (cat: ProjectCategory) => {
    setActiveCategory(cat)
    setIsModalOpen(true)
  }

  return (
    <Section id="projects" className="border-t border-content/10">
      {/* Section Header */}
      <Heading
        badge="macOS Finder · Portfolio"
        title="Projects & Repositories"
        intro="My work categorized into engineering folders. Hover or touch any directory to inspect files in the macOS MacBook file browser below, or tap to open the native upload dialog sheet."
        action={
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-pill bg-[#007aff] px-6 py-3 font-semibold text-white shadow-md transition-colors hover:bg-[#0066d6] dark:bg-[#0a84ff]"
            >
              <Maximize2 className="size-4" />
              Open macOS Upload Dialog
            </button>
            <a
              href="https://github.com/Jainishcodee?tab=repositories"
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-pill border border-content px-6 py-3 font-semibold transition-colors duration-300 hover:bg-content hover:text-surface"
            >
              <GithubIcon className="size-4" />
              GitHub Profile
            </a>
          </div>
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
                onSelect={handleSelectFolder}
                onOpenModal={handleOpenModal}
              />
            </Reveal>
          )
        })}
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Live macOS MacBook File Picker / Finder Window (Inline Experience) */}
      {/* ------------------------------------------------------------------ */}
      <div className="mt-12 md:mt-16">
        <Reveal>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 px-1">
            <div className="flex items-center gap-2">
              <span className="grid size-7 place-items-center rounded-lg bg-content/10 text-content">
                <Laptop className="size-4" />
              </span>
              <div>
                <h4 className="text-sm font-bold text-content uppercase tracking-wider">
                  MacBook File Chooser — {activeCategory}
                </h4>
                <p className="text-xs text-content/55">
                  Browse files, click for Quick Look inspection, double-click or press &quot;Open&quot; to launch.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-content/15 bg-surface-2 px-3 py-1 text-xs text-content/70">
                <span className="size-2 rounded-full bg-[#28c840] animate-pulse" />
                Live macOS Sheet
              </span>
              <button
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-content/25 px-3 py-1 text-xs font-semibold text-content hover:bg-content hover:text-surface transition-colors"
              >
                <Maximize2 className="size-3" />
                Pop out Dialog
              </button>
            </div>
          </div>

          {/* Embedded macOS Finder Window */}
          <MacFinderDialog
            allProjects={projects}
            activeCategory={activeCategory}
            onSelectCategory={(cat) => setActiveCategory(cat)}
            isModal={false}
          />
        </Reveal>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Modal macOS File Upload Sheet (pops open when triggered)           */}
      {/* ------------------------------------------------------------------ */}
      <MacFinderDialog
        allProjects={projects}
        activeCategory={activeCategory}
        onSelectCategory={(cat) => setActiveCategory(cat)}
        isModal={true}
        isOpen={isModalOpen}
        onCloseModal={() => setIsModalOpen(false)}
      />

      {/* ------------------------------------------------------------------ */}
      {/* Featured Project Showcase Cards                                    */}
      {/* ------------------------------------------------------------------ */}
      <div className="mt-20 md:mt-28">
        <Reveal>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5 border-b border-content/15 pb-6">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-peri">
                <Sparkles className="size-4" /> Spotlight
              </span>
              <h3 className="headline mt-2 text-3xl md:text-5xl">Featured Highlights</h3>
              <p className="mt-2 max-w-2xl text-base text-content/70">
                Key production systems and AI tools with verified repository code and deployment architectures.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {topFeatured.slice(0, 4).map((p, i) => (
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
