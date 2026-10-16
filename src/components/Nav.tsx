import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useState } from 'react'
import { nav, profile } from '../data/site'
import { useTheme } from '../hooks/useTheme'
import { MoonIcon, SunIcon } from './primitives'

/** The four-colour bar pinned to the very top of the page. */
export function TopStripe() {
  return (
    <div aria-hidden className="fixed inset-x-0 top-0 z-60 flex h-1.5">
      <span className="flex-1 bg-blue" />
      <span className="flex-[1.4] bg-lime" />
      <span className="flex-[1.6] bg-peri" />
      <span className="flex-1 bg-pink" />
    </div>
  )
}

function ThemeToggle() {
  const { theme, toggle } = useTheme()
  return (
    <button
      onClick={toggle}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      className="relative grid size-11 place-items-center overflow-hidden rounded-pill border border-content/25 transition-colors duration-300 hover:border-content"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ y: 14, opacity: 0, rotate: -30 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: -14, opacity: 0, rotate: 30 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 30))

  return (
    <>
      <TopStripe />

      <header
        className={`fixed inset-x-0 top-1.5 z-50 border-b transition-colors duration-400 ${
          scrolled ? 'border-content/10 bg-surface/80 backdrop-blur-xl' : 'border-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-4 sm:px-8">
          <a href="#top" className="text-xl font-bold tracking-tight" aria-label="Back to top">
            {profile.name
              .split(' ')
              .map((w) => w[0])
              .join('')}
            <span className="text-peri">.</span>
          </a>

          <nav className="hidden items-center gap-9 md:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[15px] font-medium text-content/70 transition-colors duration-200 hover:text-content"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />

            <a
              href="#contact"
              className="hidden rounded-pill border border-content bg-content px-6 py-2.5 text-[15px] font-semibold text-surface transition-colors duration-300 hover:bg-transparent hover:text-content sm:block"
            >
              Contact
            </a>

            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
              className="grid size-11 place-items-center rounded-pill border border-content/25 md:hidden"
            >
              <span className="relative block h-3 w-4.5">
                <span
                  className={`absolute left-0 block h-0.5 w-full rounded bg-content transition-all duration-400 ${
                    open ? 'top-1.5 rotate-45' : 'top-0.5'
                  }`}
                />
                <span
                  className={`absolute left-0 block h-0.5 w-full rounded bg-content transition-all duration-400 ${
                    open ? 'top-1.5 -rotate-45' : 'top-2.5'
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="tone-lime fixed inset-0 z-40 md:hidden"
          >
            <nav className="flex h-full flex-col justify-center gap-3 px-8">
              {[...nav, { label: 'Contact', href: '#contact' }].map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i + 0.08, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="display border-b border-content/20 py-4 text-5xl"
                >
                  {item.label}
                </motion.a>
              ))}
              <motion.a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.4 }}
                className="mt-8 self-start rounded-pill border border-content px-6 py-3 font-semibold"
              >
                Resume →
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
