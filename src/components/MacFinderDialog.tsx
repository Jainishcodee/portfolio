import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Globe,
  Smartphone,
  Sparkles,
  Folder,
  FolderOpen,
  LayoutGrid,
  List,
  Columns3,
  Search,
  X,
  ExternalLink,
  Laptop,
  Eye,
  Check,
  HardDrive,
  Cloud,
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  Star,
} from 'lucide-react'
import type { Project, ProjectCategory } from '../data/site'
import { projectFolders } from '../data/site'
import { GithubIcon, ProjectThumb, Tag } from './primitives'

type ViewMode = 'grid' | 'list' | 'columns'

interface MacFinderDialogProps {
  allProjects: Project[]
  activeCategory: ProjectCategory | 'All' | 'Featured'
  onSelectCategory: (cat: ProjectCategory | 'All' | 'Featured') => void
  isModal?: boolean
  isOpen?: boolean
  onCloseModal?: () => void
}

export function MacFinderDialog({
  allProjects,
  activeCategory,
  onSelectCategory,
  isModal = false,
  isOpen = true,
  onCloseModal,
}: MacFinderDialogProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null)
  const [activeTag, setActiveTag] = useState<string | null>(null)
  const [showQuickLook, setShowQuickLook] = useState(true)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const searchInputRef = useRef<HTMLInputElement>(null)

  // Filter projects by category, search query, and tags
  const filteredProjects = useMemo(() => {
    return allProjects.filter((p) => {
      // Category match
      if (activeCategory === 'Featured' && !p.featured) return false
      if (
        activeCategory !== 'All' &&
        activeCategory !== 'Featured' &&
        p.category !== activeCategory
      ) {
        return false
      }

      // Tag filter
      if (activeTag) {
        if (activeTag === 'Production' && !p.highlights.some((h) => h.includes('Production') || h.includes('production') || h.includes('real-time') || h.includes('Real-time'))) {
          // Keep if featured or production
          if (!p.featured) return false
        } else if (activeTag === 'TypeScript' && !p.stack.some((s) => s.includes('TypeScript') || s.includes('React'))) {
          return false
        } else if (activeTag === 'Flutter' && !p.stack.some((s) => s.includes('Flutter') || s.includes('Dart'))) {
          return false
        } else if (activeTag === 'AI' && !p.stack.some((s) => s.includes('Python') || s.includes('AI') || s.includes('Vision') || s.includes('RAG') || s.includes('OpenCV'))) {
          return false
        }
      }

      // Search match
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        const matchesTitle = p.title.toLowerCase().includes(q)
        const matchesBlurb = p.blurb.toLowerCase().includes(q)
        const matchesDesc = p.description.toLowerCase().includes(q)
        const matchesStack = p.stack.some((s) => s.toLowerCase().includes(q))
        return matchesTitle || matchesBlurb || matchesDesc || matchesStack
      }

      return true
    })
  }, [allProjects, activeCategory, searchQuery, activeTag])

  // Select first project when filtered list changes if none selected or selected is gone
  useEffect(() => {
    if (filteredProjects.length > 0) {
      if (!selectedSlug || !filteredProjects.some((p) => p.slug === selectedSlug)) {
        setSelectedSlug(filteredProjects[0].slug)
      }
    } else {
      setSelectedSlug(null)
    }
  }, [filteredProjects, selectedSlug])

  const selectedProject = useMemo(() => {
    return allProjects.find((p) => p.slug === selectedSlug) || filteredProjects[0] || null
  }, [allProjects, selectedSlug, filteredProjects])

  // Primary link for chosen file
  const primaryUrl = selectedProject?.live || selectedProject?.repo || '#'

  // Open primary link
  const handleOpenSelected = () => {
    if (primaryUrl && primaryUrl !== '#') {
      window.open(primaryUrl, '_blank', 'noreferrer')
    }
  }

  // Keyboard shortcut listener (Escape to close, Space for QuickLook, Command/Ctrl+F to search)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isModal && onCloseModal) {
        onCloseModal()
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'f') {
        e.preventDefault()
        searchInputRef.current?.focus()
      }
      if (e.code === 'Space' && (e.target as HTMLElement).tagName !== 'INPUT') {
        e.preventDefault()
        setShowQuickLook((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isModal, onCloseModal])

  if (isModal && !isOpen) return null

  const content = (
    <div
      className={`relative flex flex-col overflow-hidden rounded-[20px] border border-black/15 bg-[#fbfaf8] text-content shadow-[0_25px_70px_rgba(0,0,0,0.28)] transition-all duration-300 dark:border-white/15 dark:bg-[#191817] dark:text-[#f1eee5] dark:shadow-[0_30px_90px_rgba(0,0,0,0.7)] ${
        isFullscreen ? 'fixed inset-4 z-50 rounded-2xl' : 'w-full'
      }`}
    >
      {/* ------------------------------------------------------------------ */}
      {/* 1. macOS Window Chrome: Titlebar & Navigation Toolbar               */}
      {/* ------------------------------------------------------------------ */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 bg-[#f4f2ea]/90 px-4 py-3 backdrop-blur-xl dark:border-white/10 dark:bg-[#201f1c]/90">
        {/* Left: Window Traffic Light Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              if (isModal && onCloseModal) {
                onCloseModal()
              } else {
                setSelectedSlug(null)
                setSearchQuery('')
              }
            }}
            title={isModal ? 'Close Window (Esc)' : 'Clear Selection'}
            aria-label="Close Window"
            className="group grid size-3.5 place-items-center rounded-full bg-[#ff5f56] text-[#4d0000] hover:brightness-90"
          >
            <span className="opacity-0 text-[9px] font-bold leading-none group-hover:opacity-100">
              ×
            </span>
          </button>
          <button
            onClick={() => {
              setSearchQuery('')
              setActiveTag(null)
            }}
            title="Minimize / Reset Filters"
            aria-label="Minimize"
            className="group grid size-3.5 place-items-center rounded-full bg-[#ffbd2e] text-[#593d00] hover:brightness-90"
          >
            <span className="opacity-0 text-[10px] font-bold leading-none group-hover:opacity-100">
              −
            </span>
          </button>
          <button
            onClick={() => setIsFullscreen((prev) => !prev)}
            title="Expand / Fullscreen"
            aria-label="Expand"
            className="group grid size-3.5 place-items-center rounded-full bg-[#27c93f] text-[#003b07] hover:brightness-90"
          >
            <span className="opacity-0 text-[8px] font-bold leading-none group-hover:opacity-100">
              +
            </span>
          </button>

          {/* Navigation arrows */}
          <div className="ml-3 hidden items-center gap-1 sm:flex">
            <button
              onClick={() => onSelectCategory('All')}
              className="grid size-7 place-items-center rounded-md text-content/50 hover:bg-black/5 hover:text-content dark:hover:bg-white/5"
              title="Back to All"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              className="grid size-7 place-items-center rounded-md text-content/30 cursor-not-allowed"
              disabled
              title="Forward"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>

        {/* Center: Breadcrumb Path Hierarchy */}
        <div className="flex items-center gap-1.5 font-mono text-xs font-medium text-content/70">
          <HardDrive className="size-3.5 text-content/50" />
          <span className="hidden sm:inline">Macintosh HD</span>
          <span className="text-content/30">&gt;</span>
          <span className="hidden sm:inline">Users</span>
          <span className="text-content/30 hidden sm:inline">&gt;</span>
          <span className="hidden sm:inline">jainish</span>
          <span className="text-content/30 hidden sm:inline">&gt;</span>
          <span className="font-semibold text-content">Projects</span>
          <span className="text-content/30">&gt;</span>
          <span className="inline-flex items-center gap-1 rounded bg-black/5 px-2 py-0.5 font-semibold text-peri dark:bg-white/5">
            {activeCategory === 'All'
              ? '🗂️ All Repositories'
              : activeCategory === 'Featured'
              ? '⭐ Featured Work'
              : activeCategory === 'Website'
              ? '🌐 Website'
              : activeCategory === 'Mobile App'
              ? '📱 Mobile App'
              : '🤖 AI Related'}
          </span>
        </div>

        {/* Right: View Switcher, QuickLook Toggle, Search Bar */}
        <div className="flex items-center gap-2">
          {/* Segmented view controls (Icons, List, Columns) */}
          <div className="flex items-center rounded-lg border border-black/10 bg-black/5 p-0.5 dark:border-white/10 dark:bg-white/5">
            <button
              onClick={() => setViewMode('grid')}
              title="Icons / Grid View"
              className={`rounded-md p-1.5 transition-colors ${
                viewMode === 'grid'
                  ? 'bg-surface text-content shadow-xs dark:bg-[#2b2a27]'
                  : 'text-content/60 hover:text-content'
              }`}
            >
              <LayoutGrid className="size-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              title="List View"
              className={`rounded-md p-1.5 transition-colors ${
                viewMode === 'list'
                  ? 'bg-surface text-content shadow-xs dark:bg-[#2b2a27]'
                  : 'text-content/60 hover:text-content'
              }`}
            >
              <List className="size-4" />
            </button>
            <button
              onClick={() => setViewMode('columns')}
              title="Columns View"
              className={`rounded-md p-1.5 transition-colors ${
                viewMode === 'columns'
                  ? 'bg-surface text-content shadow-xs dark:bg-[#2b2a27]'
                  : 'text-content/60 hover:text-content'
              }`}
            >
              <Columns3 className="size-4" />
            </button>
          </div>

          {/* QuickLook Inspector Toggle */}
          <button
            onClick={() => setShowQuickLook((prev) => !prev)}
            title="Toggle Quick Look Preview (Spacebar)"
            className={`hidden sm:grid size-8 place-items-center rounded-lg border border-black/10 transition-colors ${
              showQuickLook
                ? 'bg-content text-surface'
                : 'bg-black/5 text-content/70 hover:bg-black/10 dark:bg-white/5'
            }`}
          >
            <Eye className="size-4" />
          </button>

          {/* Search Box */}
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-content/40" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search files..."
              className="w-32 rounded-lg border border-black/10 bg-surface/80 py-1.5 pr-6 pl-8 text-xs text-content placeholder:text-content/40 focus:w-44 focus:border-peri focus:outline-hidden dark:border-white/10 dark:bg-[#1a1917] sm:w-40 sm:focus:w-52 transition-all duration-300"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute top-1/2 right-2 -translate-y-1/2 text-content/40 hover:text-content"
              >
                <X className="size-3" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* 2. Main Body: Sidebar + File Viewport + QuickLook Preview          */}
      {/* ------------------------------------------------------------------ */}
      <div className="grid min-h-[460px] md:min-h-[520px] grid-cols-12 divide-y divide-black/10 dark:divide-white/10 md:divide-x md:divide-y-0">
        {/* Left Sidebar (macOS Finder Sidebar) */}
        <aside className="col-span-12 md:col-span-3 lg:col-span-2.5 bg-black/[0.02] p-3 dark:bg-white/[0.02]">
          {/* Favorites */}
          <div className="space-y-1">
            <p className="px-2.5 py-1 text-[11px] font-bold tracking-wider text-content/40 uppercase">
              Favorites
            </p>

            <button
              onClick={() => onSelectCategory('All')}
              className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                activeCategory === 'All'
                  ? 'bg-[#007aff] text-white dark:bg-[#0a84ff]'
                  : 'text-content/75 hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              <span className="flex items-center gap-2">
                <Folder className="size-4" />
                All Projects
              </span>
              <span
                className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                  activeCategory === 'All' ? 'bg-white/20 text-white' : 'text-content/50'
                }`}
              >
                {allProjects.length}
              </span>
            </button>

            <button
              onClick={() => onSelectCategory('Website')}
              className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                activeCategory === 'Website'
                  ? 'bg-[#007aff] text-white dark:bg-[#0a84ff]'
                  : 'text-content/75 hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              <span className="flex items-center gap-2">
                <Globe className="size-4 text-peri" />
                Website
              </span>
              <span
                className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                  activeCategory === 'Website' ? 'bg-white/20 text-white' : 'text-content/50'
                }`}
              >
                {allProjects.filter((p) => p.category === 'Website').length}
              </span>
            </button>

            <button
              onClick={() => onSelectCategory('Mobile App')}
              className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                activeCategory === 'Mobile App'
                  ? 'bg-[#007aff] text-white dark:bg-[#0a84ff]'
                  : 'text-content/75 hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              <span className="flex items-center gap-2">
                <Smartphone className="size-4 text-[#28c840]" />
                Mobile App
              </span>
              <span
                className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                  activeCategory === 'Mobile App' ? 'bg-white/20 text-white' : 'text-content/50'
                }`}
              >
                {allProjects.filter((p) => p.category === 'Mobile App').length}
              </span>
            </button>

            <button
              onClick={() => onSelectCategory('AI Related')}
              className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                activeCategory === 'AI Related'
                  ? 'bg-[#007aff] text-white dark:bg-[#0a84ff]'
                  : 'text-content/75 hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              <span className="flex items-center gap-2">
                <Sparkles className="size-4 text-[#af52de]" />
                AI Related
              </span>
              <span
                className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                  activeCategory === 'AI Related' ? 'bg-white/20 text-white' : 'text-content/50'
                }`}
              >
                {allProjects.filter((p) => p.category === 'AI Related').length}
              </span>
            </button>

            <button
              onClick={() => onSelectCategory('Featured')}
              className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                activeCategory === 'Featured'
                  ? 'bg-[#007aff] text-white dark:bg-[#0a84ff]'
                  : 'text-content/75 hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              <span className="flex items-center gap-2">
                <Star className="size-4 text-amber-500" />
                Featured Work
              </span>
              <span
                className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                  activeCategory === 'Featured' ? 'bg-white/20 text-white' : 'text-content/50'
                }`}
              >
                {allProjects.filter((p) => p.featured).length}
              </span>
            </button>
          </div>

          {/* Tags */}
          <div className="mt-5 space-y-1">
            <p className="px-2.5 py-1 text-[11px] font-bold tracking-wider text-content/40 uppercase">
              Filter Tags
            </p>
            {[
              { id: 'Production', label: 'Production Ready', color: 'bg-red-500' },
              { id: 'TypeScript', label: 'React & TS', color: 'bg-blue-500' },
              { id: 'Flutter', label: 'Flutter & Dart', color: 'bg-emerald-500' },
              { id: 'AI', label: 'Python & AI / ML', color: 'bg-purple-500' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTag((cur) => (cur === t.id ? null : t.id))}
                className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1 text-xs transition-colors ${
                  activeTag === t.id
                    ? 'bg-content/10 font-semibold text-content'
                    : 'text-content/70 hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                <span className="flex items-center gap-2">
                  <span className={`size-2.5 rounded-full ${t.color}`} />
                  {t.label}
                </span>
                {activeTag === t.id && <Check className="size-3 text-peri" />}
              </button>
            ))}
          </div>

          {/* Locations */}
          <div className="mt-5 hidden space-y-1 lg:block">
            <p className="px-2.5 py-1 text-[11px] font-bold tracking-wider text-content/40 uppercase">
              Devices
            </p>
            <div className="flex items-center gap-2 rounded-lg px-2.5 py-1 text-xs text-content/60">
              <Laptop className="size-4 text-content/50" />
              <span>Jainish&apos;s MacBook Pro</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg px-2.5 py-1 text-xs text-content/60">
              <Cloud className="size-4 text-content/50" />
              <span>iCloud Drive</span>
            </div>
          </div>
        </aside>

        {/* Center: File Viewport */}
        <main
          className={`col-span-12 overflow-y-auto p-4 transition-all duration-300 ${
            showQuickLook && selectedProject
              ? 'md:col-span-5 lg:col-span-5.5'
              : 'md:col-span-9 lg:col-span-9.5'
          }`}
        >
          {filteredProjects.length === 0 ? (
            <div className="flex h-64 flex-col items-center justify-center text-center">
              <FolderOpen className="size-12 text-content/25" />
              <p className="mt-3 text-base font-semibold text-content/70">No files found</p>
              <p className="mt-1 text-xs text-content/40">
                Try searching with different keywords or reset tags.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('')
                  setActiveTag(null)
                  onSelectCategory('All')
                }}
                className="mt-4 rounded-lg bg-content/10 px-3 py-1.5 text-xs font-semibold text-content hover:bg-content/15"
              >
                Reset Filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            /* ---------------------------------------------------------------- */
            /* ICONS / GRID VIEW (Authentic macOS File Grid)                     */
            /* ---------------------------------------------------------------- */
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((p) => {
                const isSelected = selectedSlug === p.slug
                const ext = p.fileExtension || '.app'

                return (
                  <div
                    key={p.slug}
                    onClick={() => setSelectedSlug(p.slug)}
                    onDoubleClick={() => {
                      setSelectedSlug(p.slug)
                      handleOpenSelected()
                    }}
                    className={`group relative flex flex-col items-center rounded-xl p-3 text-center transition-all duration-200 cursor-pointer select-none ${
                      isSelected
                        ? 'bg-[#007aff]/15 ring-2 ring-[#007aff] dark:bg-[#0a84ff]/25 dark:ring-[#0a84ff]'
                        : 'hover:bg-black/5 dark:hover:bg-white/5'
                    }`}
                  >
                    {/* macOS App / File Icon */}
                    <div className="relative mb-2 flex size-16 items-center justify-center rounded-2xl bg-linear-to-b from-white to-gray-100 shadow-md transition-transform duration-300 group-hover:scale-105 dark:from-[#2d2b27] dark:to-[#22211e]">
                      <span className="font-mono text-xl font-bold text-content">
                        {p.category === 'Website' ? (
                          <Globe className="size-8 text-peri" />
                        ) : p.category === 'Mobile App' ? (
                          <Smartphone className="size-8 text-[#28c840]" />
                        ) : (
                          <Sparkles className="size-8 text-[#af52de]" />
                        )}
                      </span>

                      {/* File format extension badge */}
                      <span className="absolute -bottom-1.5 rounded-full bg-content px-2 py-0.2 text-[9px] font-bold text-surface uppercase shadow-sm">
                        {ext}
                      </span>

                      {/* Live demo indicator dot */}
                      {p.live && (
                        <span
                          className="absolute -top-1 -right-1 size-3 rounded-full border-2 border-surface bg-[#28c840]"
                          title="Live Demo Available"
                        />
                      )}
                    </div>

                    {/* File Name */}
                    <p
                      className={`max-w-full truncate text-xs font-semibold ${
                        isSelected
                          ? 'text-[#007aff] dark:text-[#52a4ff]'
                          : 'text-content group-hover:text-peri'
                      }`}
                    >
                      {p.title}
                    </p>

                    {/* Kind & Year */}
                    <p className="mt-0.5 max-w-full truncate text-[11px] text-content/50">
                      {p.category} · {p.year}
                    </p>

                    {/* File Size */}
                    <span className="mt-1 font-mono text-[10px] text-content/40">
                      {p.fileSize || '12.4 MB'}
                    </span>
                  </div>
                )
              })}
            </div>
          ) : viewMode === 'list' ? (
            /* ---------------------------------------------------------------- */
            /* LIST VIEW (Authentic macOS Finder Table)                         */
            /* ---------------------------------------------------------------- */
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-black/10 text-content/50 dark:border-white/10">
                    <th className="py-2 pr-3 font-semibold">Name</th>
                    <th className="py-2 px-3 font-semibold">Date</th>
                    <th className="py-2 px-3 font-semibold">Kind</th>
                    <th className="py-2 px-3 font-semibold">Size</th>
                    <th className="py-2 pl-3 text-right font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 dark:divide-white/5">
                  {filteredProjects.map((p) => {
                    const isSelected = selectedSlug === p.slug
                    return (
                      <tr
                        key={p.slug}
                        onClick={() => setSelectedSlug(p.slug)}
                        onDoubleClick={() => {
                          setSelectedSlug(p.slug)
                          handleOpenSelected()
                        }}
                        className={`cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-[#007aff]/15 font-semibold text-[#007aff] dark:bg-[#0a84ff]/25 dark:text-[#52a4ff]'
                            : 'hover:bg-black/5 dark:hover:bg-white/5'
                        }`}
                      >
                        <td className="py-2.5 pr-3">
                          <div className="flex items-center gap-2">
                            {p.category === 'Website' ? (
                              <Globe className="size-4 shrink-0 text-peri" />
                            ) : p.category === 'Mobile App' ? (
                              <Smartphone className="size-4 shrink-0 text-[#28c840]" />
                            ) : (
                              <Sparkles className="size-4 shrink-0 text-[#af52de]" />
                            )}
                            <span className="truncate max-w-[160px] sm:max-w-xs">{p.title}</span>
                            <span className="text-[10px] font-mono text-content/40">
                              {p.fileExtension || '.app'}
                            </span>
                          </div>
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap text-content/60">{p.year}</td>
                        <td className="py-2.5 px-3 whitespace-nowrap text-content/60">
                          {p.category}
                        </td>
                        <td className="py-2.5 px-3 font-mono text-[11px] text-content/50">
                          {p.fileSize || '12.4 MB'}
                        </td>
                        <td className="py-2.5 pl-3 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            {p.live && (
                              <a
                                href={p.live}
                                target="_blank"
                                rel="noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="rounded-md bg-content/10 px-2 py-0.5 text-[10px] font-semibold text-content hover:bg-content hover:text-surface"
                              >
                                Live
                              </a>
                            )}
                            {p.repo && (
                              <a
                                href={p.repo}
                                target="_blank"
                                rel="noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="rounded-md border border-content/20 p-1 text-content/70 hover:border-content hover:text-content"
                              >
                                <ExternalLink className="size-3" />
                              </a>
                            )}
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            /* ---------------------------------------------------------------- */
            /* COLUMNS VIEW (macOS Hierarchical Columns)                        */
            /* ---------------------------------------------------------------- */
            <div className="grid grid-cols-1 divide-y divide-black/10 dark:divide-white/10 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
              {/* Column 1: Subfolders */}
              <div className="p-2 space-y-1">
                <p className="px-2 py-1 text-[11px] font-bold uppercase text-content/40">
                  Directories
                </p>
                {projectFolders.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => onSelectCategory(f.id)}
                    className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-xs transition-colors ${
                      activeCategory === f.id
                        ? 'bg-[#007aff] text-white dark:bg-[#0a84ff]'
                        : 'text-content/75 hover:bg-black/5 dark:hover:bg-white/5'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Folder className="size-4" />
                      {f.name}
                    </span>
                    <ChevronRight className="size-3.5 opacity-60" />
                  </button>
                ))}
              </div>

              {/* Column 2: Files in Selected Directory */}
              <div className="p-2 space-y-1">
                <p className="px-2 py-1 text-[11px] font-bold uppercase text-content/40">Files</p>
                {filteredProjects.map((p) => {
                  const isSelected = selectedSlug === p.slug
                  return (
                    <button
                      key={p.slug}
                      onClick={() => setSelectedSlug(p.slug)}
                      className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs text-left transition-colors ${
                        isSelected
                          ? 'bg-[#007aff]/15 font-semibold text-[#007aff] dark:bg-[#0a84ff]/25 dark:text-[#52a4ff]'
                          : 'text-content/75 hover:bg-black/5 dark:hover:bg-white/5'
                      }`}
                    >
                      <span className="truncate pr-2">{p.title}</span>
                      <span className="font-mono text-[10px] opacity-50">
                        {p.fileExtension || '.app'}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          )}
        </main>

        {/* Right: macOS QuickLook / File Inspector Pane */}
        {showQuickLook && selectedProject && (
          <aside className="col-span-12 md:col-span-4 lg:col-span-4 bg-black/[0.015] p-5 dark:bg-white/[0.015] flex flex-col justify-between">
            <div>
              {/* Preview Screenshot / Thumbnail with faux window frame */}
              <div className="relative overflow-hidden rounded-xl border border-black/10 shadow-sm dark:border-white/10">
                <ProjectThumb project={selectedProject} />
                <span className="absolute top-2.5 left-2.5 rounded-full bg-surface/90 px-2.5 py-0.5 text-[11px] font-bold text-content backdrop-blur-sm">
                  {selectedProject.category}
                </span>
                {selectedProject.live && (
                  <span className="absolute top-2.5 right-2.5 flex items-center gap-1 rounded-full bg-black/80 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm">
                    <span className="size-1.5 rounded-full bg-[#28c840]" />
                    Live
                  </span>
                )}
              </div>

              {/* File Title and Metadata */}
              <div className="mt-4">
                <h4 className="headline text-xl text-content">{selectedProject.title}</h4>
                <p className="mt-1 font-mono text-xs text-content/50">
                  {selectedProject.title.toLowerCase().replace(/\s+/g, '-') +
                    (selectedProject.fileExtension || '.app')}{' '}
                  · {selectedProject.fileSize || '12.4 MB'}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-content/75">
                  {selectedProject.description}
                </p>
              </div>

              {/* Highlights */}
              <div className="mt-4 space-y-1.5 border-t border-black/10 pt-3 dark:border-white/10">
                <p className="text-[11px] font-bold tracking-wider text-content/40 uppercase">
                  Highlights
                </p>
                {selectedProject.highlights.map((h) => (
                  <div key={h} className="flex gap-2 text-xs leading-snug text-content/70">
                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-peri" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              {/* Stack Tags */}
              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-black/10 pt-3 dark:border-white/10">
                {selectedProject.stack.map((s) => (
                  <Tag key={s}>{s}</Tag>
                ))}
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="mt-6 flex flex-wrap gap-2 border-t border-black/10 pt-4 dark:border-white/10">
              {selectedProject.live && (
                <a
                  href={selectedProject.live}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#007aff] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0066d6] dark:bg-[#0a84ff]"
                >
                  <ExternalLink className="size-3.5" />
                  Open Live Demo
                </a>
              )}
              {selectedProject.repo && (
                <a
                  href={selectedProject.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-black/15 bg-surface px-3 py-2 text-xs font-semibold text-content transition-colors hover:bg-black/5 dark:border-white/15 dark:bg-surface-2 dark:hover:bg-white/5"
                >
                  <GithubIcon className="size-3.5" />
                  GitHub Repo
                </a>
              )}
            </div>
          </aside>
        )}
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* 3. macOS Bottom Action Bar (Authentic macOS File Dialog Controls)    */}
      {/* ------------------------------------------------------------------ */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/10 bg-[#f4f2ea]/90 px-5 py-3 backdrop-blur-xl dark:border-white/10 dark:bg-[#201f1c]/90">
        <div className="flex items-center gap-3 text-xs text-content/60">
          <span className="font-medium">
            Format: <strong className="text-content">All Project Files (*.*)</strong>
          </span>
          <span className="hidden sm:inline text-content/30">•</span>
          <span className="hidden sm:inline">
            {filteredProjects.length} items{' '}
            {selectedProject ? `(Selected: "${selectedProject.title}")` : ''}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {isModal && onCloseModal && (
            <button
              onClick={onCloseModal}
              className="rounded-lg border border-black/15 bg-surface px-4 py-1.5 text-xs font-medium text-content transition-colors hover:bg-black/5 dark:border-white/15 dark:bg-surface-2 dark:hover:bg-white/5"
            >
              Cancel
            </button>
          )}

          <button
            onClick={handleOpenSelected}
            disabled={!selectedProject || primaryUrl === '#'}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#007aff] px-5 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#0066d6] disabled:opacity-50 dark:bg-[#0a84ff]"
          >
            <span>Open Project</span>
            <ArrowRight className="size-3.5" />
          </button>
        </div>
      </div>
    </div>
  )

  if (isModal) {
    return (
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
            {/* Dark frosted glass backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseModal}
              className="fixed inset-0 bg-black/60 backdrop-blur-md"
            />

            {/* macOS Window Sheet Dialog Drop-down */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-5xl"
            >
              {content}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    )
  }

  return content
}
