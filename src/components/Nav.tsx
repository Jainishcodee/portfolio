import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useState } from 'react'
import { nav, profile } from '../data/site'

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
          scrolled ? 'border-ink/15 bg-cream/85 backdrop-blur-md' : 'border-transparent'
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
                className="text-[15px] font-medium text-ink/70 transition-colors duration-200 hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden rounded-pill border border-ink bg-ink px-6 py-2.5 text-[15px] font-semibold text-cream transition-colors duration-300 hover:bg-transparent hover:text-ink sm:block"
            >
              Contact
            </a>

            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
              className="grid size-11 place-items-center rounded-pill border border-ink md:hidden"
            >
              <span className="relative block h-3 w-4.5">
                <span
                  className={`absolute left-0 block h-0.5 w-full rounded bg-ink transition-all duration-400 ${
                    open ? 'top-1.5 rotate-45' : 'top-0.5'
                  }`}
                />
                <span
                  className={`absolute left-0 block h-0.5 w-full rounded bg-ink transition-all duration-400 ${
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
            className="fixed inset-0 z-40 bg-lime md:hidden"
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
                  className="display border-b border-ink/20 py-4 text-5xl"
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
                className="mt-8 self-start rounded-pill border border-ink px-6 py-3 font-semibold"
              >
                Download résumé →
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
