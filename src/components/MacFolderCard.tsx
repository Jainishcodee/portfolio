import { motion } from 'motion/react'
import { useState } from 'react'
import {
  Globe,
  Smartphone,
  Sparkles,
  Folder,
  FolderOpen,
  ArrowUpRight,
} from 'lucide-react'
import type { Project, ProjectCategory } from '../data/site'

interface MacFolderCardProps {
  category: ProjectCategory
  name: string
  path: string
  badge: string
  description: string
  projects: Project[]
  isActive: boolean
  accentColor: string
  onSelect: (category: ProjectCategory) => void
  onOpenModal: (category: ProjectCategory) => void
}

const CATEGORY_ICONS: Record<ProjectCategory, typeof Globe> = {
  Website: Globe,
  'Mobile App': Smartphone,
  'AI Related': Sparkles,
}

const FOLDER_THEMES: Record<
  ProjectCategory,
  {
    gradient: string
    pocket: string
    border: string
    glow: string
    tagBg: string
    tagText: string
  }
> = {
  Website: {
    gradient: 'from-[#007aff] via-[#0066d6] to-[#004bb5]',
    pocket: 'bg-[#0051c7]',
    border: 'border-[#3892ff]/40',
    glow: 'rgba(0, 122, 255, 0.35)',
    tagBg: 'bg-[#007aff]/15 text-[#007aff] dark:text-[#52a4ff]',
    tagText: 'text-[#007aff]',
  },
  'Mobile App': {
    gradient: 'from-[#28c840] via-[#20ad35] to-[#178f29]',
    pocket: 'bg-[#1b8529]',
    border: 'border-[#4ce061]/40',
    glow: 'rgba(40, 200, 64, 0.35)',
    tagBg: 'bg-[#28c840]/15 text-[#1e962e] dark:text-[#50e368]',
    tagText: 'text-[#28c840]',
  },
  'AI Related': {
    gradient: 'from-[#af52de] via-[#9333ea] to-[#7928ca]',
    pocket: 'bg-[#6b21a8]',
    border: 'border-[#c084fc]/40',
    glow: 'rgba(175, 82, 222, 0.35)',
    tagBg: 'bg-[#af52de]/15 text-[#9333ea] dark:text-[#d8b4fe]',
    tagText: 'text-[#af52de]',
  },
}

export function MacFolderCard({
  category,
  name,
  path,
  badge,
  description,
  projects,
  isActive,
  accentColor,
  onSelect,
  onOpenModal,
}: MacFolderCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const IconComponent = CATEGORY_ICONS[category] || Folder
  const theme = FOLDER_THEMES[category] || FOLDER_THEMES.Website

  // Grab up to 3 projects to display as peeking files
  const previewProjects = projects.slice(0, 3)

  return (
    <div
      onMouseEnter={() => {
        setIsHovered(true)
        onSelect(category)
      }}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={() => {
        onSelect(category)
      }}
      onClick={() => {
        onSelect(category)
        onOpenModal(category)
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect(category)
          onOpenModal(category)
        }
      }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-[26px] border p-6 text-left transition-all duration-500 cursor-pointer select-none md:p-7 ${
        isActive
          ? 'border-content/40 bg-surface-2 shadow-[0_16px_36px_-12px_rgba(0,0,0,0.18)] dark:shadow-[0_20px_45px_-12px_rgba(0,0,0,0.6)] ring-2 ring-peri/50'
          : 'border-content/15 bg-surface-2/70 hover:border-content/30 hover:bg-surface-2 hover:shadow-xl'
      }`}
    >
      {/* Ambient background glow when hovered or active */}
      <div
        className="pointer-events-none absolute -top-16 -right-16 size-44 rounded-full blur-3xl transition-opacity duration-500"
        style={{
          background: accentColor,
          opacity: isHovered || isActive ? 0.22 : 0.06,
        }}
      />

      {/* Top Header: Badge, Path, and Action Pill */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${theme.tagBg}`}
        >
          <span className="size-1.5 rounded-full" style={{ backgroundColor: accentColor }} />
          {badge}
        </span>

        <span className="flex items-center gap-1 font-mono text-[11px] text-content/50">
          <span className="hidden sm:inline">{path}</span>
          <span className="rounded-full bg-content/10 px-2 py-0.5 text-xs font-semibold text-content/75">
            {projects.length} files
          </span>
        </span>
      </div>

      {/* 3D macOS Folder Graphic Container */}
      <div className="relative my-6 flex h-44 w-full items-center justify-center perspective-[800px] md:my-8 md:h-48">
        <div className="relative h-36 w-48 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 md:h-40 md:w-56">
          {/* Back folder tab and body */}
          <div className="absolute inset-0">
            {/* Top tab */}
            <div
              className={`absolute top-0 left-3 h-5 w-20 rounded-t-lg bg-linear-to-b ${theme.gradient} opacity-90 shadow-sm`}
            />
            {/* Folder back plate */}
            <div
              className={`absolute top-3.5 inset-x-0 bottom-0 rounded-2xl bg-linear-to-b ${theme.gradient} shadow-lg opacity-95`}
            />
          </div>

          {/* Peeking Project Files / Documents tucked inside the folder */}
          <div className="absolute inset-x-4 top-2 bottom-3 z-10 flex items-end justify-center gap-2 overflow-visible">
            {previewProjects.map((p, idx) => {
              // Calculate slide offsets when folder opens on hover
              const translateOffsets = [
                isHovered || isActive ? '-translate-y-7 -rotate-8' : '-translate-y-1 -rotate-3',
                isHovered || isActive ? '-translate-y-9 rotate-0' : '-translate-y-2 rotate-0',
                isHovered || isActive ? '-translate-y-7 rotate-8' : '-translate-y-1 rotate-3',
              ]

              return (
                <motion.div
                  key={p.slug}
                  className={`w-24 shrink-0 rounded-xl border border-white/30 bg-surface p-2 shadow-md backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] dark:bg-[#1f1e1c] ${
                    translateOffsets[idx] || ''
                  }`}
                  style={{
                    zIndex: idx + 2,
                  }}
                >
                  <div className="flex items-center justify-between border-b border-content/10 pb-1">
                    <span className="font-mono text-[9px] font-bold text-content/70">
                      {p.fileExtension || '.app'}
                    </span>
                    <span className="size-1.5 rounded-full bg-peri" />
                  </div>
                  <p className="mt-1.5 truncate text-[11px] font-semibold text-content">
                    {p.title}
                  </p>
                  <p className="truncate text-[9px] text-content/50">
                    {p.stack[0]} · {p.year}
                  </p>
                </motion.div>
              )
            })}
          </div>

          {/* Front folder pocket / flap (tilts forward on hover like an authentic macOS folder) */}
          <div
            className={`absolute top-7 inset-x-0 bottom-0 z-20 flex flex-col justify-between rounded-2xl border-t border-white/40 bg-linear-to-b ${theme.gradient} p-4 shadow-xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]`}
            style={{
              transformOrigin: 'bottom center',
              transform:
                isHovered || isActive
                  ? 'perspective(600px) rotateX(-24deg) translateY(4px)'
                  : 'perspective(600px) rotateX(0deg)',
              boxShadow: isHovered || isActive ? `0 18px 30px -8px ${theme.glow}` : undefined,
            }}
          >
            {/* Folder shine and emboss line */}
            <div className="flex items-center justify-between">
              <span className="grid size-10 place-items-center rounded-xl bg-white/20 text-white shadow-inner backdrop-blur-sm">
                <IconComponent className="size-5" />
              </span>

              <span className="flex items-center gap-1 rounded-full bg-black/20 px-2.5 py-0.5 text-[11px] font-medium text-white/90 backdrop-blur-sm">
                {isHovered || isActive ? (
                  <FolderOpen className="size-3" />
                ) : (
                  <Folder className="size-3" />
                )}
                {projects.length} Files
              </span>
            </div>

            {/* Embossed folder label & bottom decorative line */}
            <div className="border-t border-white/20 pt-2 text-white">
              <p className="font-sans text-xs font-bold tracking-wide drop-shadow-sm uppercase">
                {name}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Content: Title, Description, and CTA trigger */}
      <div className="relative z-10 mt-auto">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="headline text-2xl text-content transition-colors group-hover:text-peri md:text-3xl">
              {name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-content/70 line-clamp-2 md:text-base">
              {description}
            </p>
          </div>

          <div
            className={`grid size-10 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
              isActive
                ? 'border-content bg-content text-surface'
                : 'border-content/25 text-content group-hover:border-content group-hover:bg-content group-hover:text-surface'
            }`}
            title="Open macOS File Dialog"
          >
            <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>

        {/* Mini tech stack preview */}
        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-content/10 pt-4">
          {projects
            .flatMap((p) => p.stack)
            .filter((v, i, a) => a.indexOf(v) === i)
            .slice(0, 4)
            .map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-content/5 px-2.5 py-0.5 text-[11px] font-medium text-content/75"
              >
                {tech}
              </span>
            ))}
          <span className="rounded-full bg-content/5 px-2 py-0.5 text-[11px] font-medium text-content/50">
            +{projects.length} repos
          </span>
        </div>
      </div>
    </div>
  )
}
