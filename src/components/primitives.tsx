import { motion, useInView, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import { useEffect, useRef, useState } from 'react'

/* ------------------------------------------------------------------ */
/* Reveal — fades + lifts content into view once                       */
/* ------------------------------------------------------------------ */

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className = '',
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const inView = useInView(ref, { once: true, margin: '-8% 0px -8% 0px' })

  // Safety net: if IntersectionObserver never fires (unsupported, or a very
  // tall viewport), show the content anyway rather than leaving it invisible.
  const [forced, setForced] = useState(false)
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return setForced(true)
    const t = setTimeout(() => setForced(true), 3000)
    return () => clearTimeout(t)
  }, [])

  const shown = reduced || inView || forced

  return (
    <motion.div
      ref={ref}
      initial={reduced ? false : { opacity: 0, y }}
      animate={shown ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* ------------------------------------------------------------------ */
/* Section shell                                                       */
/* ------------------------------------------------------------------ */

type Tone = 'cream' | 'lime' | 'ink'

const TONE: Record<Tone, string> = {
  cream: 'bg-cream text-ink',
  lime: 'bg-lime text-ink',
  ink: 'bg-ink text-cream',
}

export function Section({
  id,
  tone = 'cream',
  children,
  className = '',
}: {
  id?: string
  tone?: Tone
  children: ReactNode
  className?: string
}) {
  return (
    <section id={id} className={`${TONE[tone]} px-5 sm:px-8 ${className}`}>
      <div className="mx-auto max-w-[1240px] py-20 md:py-28">{children}</div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Badge — outlined pill used as a section eyebrow                     */
/* ------------------------------------------------------------------ */

export function Badge({
  children,
  tone = 'ink',
  className = '',
}: {
  children: ReactNode
  tone?: 'ink' | 'cream'
  className?: string
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-pill border px-4 py-1.5 text-sm font-medium ${
        tone === 'cream' ? 'border-cream/40 text-cream' : 'border-ink/35 text-ink'
      } ${className}`}
    >
      <span
        aria-hidden
        className={`size-1.5 rounded-full ${tone === 'cream' ? 'bg-cream' : 'bg-ink'}`}
      />
      {children}
    </span>
  )
}

/* ------------------------------------------------------------------ */
/* Section heading — badge + big headline                              */
/* ------------------------------------------------------------------ */

export function Heading({
  badge,
  title,
  intro,
  tone = 'ink',
  align = 'left',
  action,
}: {
  badge: string
  title: ReactNode
  intro?: string
  tone?: 'ink' | 'cream'
  align?: 'left' | 'center'
  action?: ReactNode
}) {
  const centered = align === 'center'
  return (
    <Reveal>
      <div
        className={`mb-12 flex flex-col gap-5 md:mb-16 ${
          centered ? 'items-center text-center' : 'items-start'
        } ${action ? 'md:flex-row md:items-end md:justify-between' : ''}`}
      >
        <div className={centered ? 'flex flex-col items-center' : ''}>
          <Badge tone={tone}>{badge}</Badge>
          <h2 className="headline mt-5 text-[2.75rem] sm:text-6xl md:text-7xl">{title}</h2>
          {intro && (
            <p
              className={`mt-5 max-w-2xl text-lg leading-relaxed ${
                tone === 'cream' ? 'text-cream/70' : 'text-ink/70'
              }`}
            >
              {intro}
            </p>
          )}
        </div>
        {action}
      </div>
    </Reveal>
  )
}

/* ------------------------------------------------------------------ */
/* Button — solid pill, the site's primary CTA                         */
/* ------------------------------------------------------------------ */

export function Button({
  href,
  children,
  variant = 'solid',
  className = '',
  external,
}: {
  href: string
  children: ReactNode
  variant?: 'solid' | 'outline' | 'cream'
  className?: string
  external?: boolean
}) {
  const styles = {
    solid: 'bg-ink text-cream border-ink hover:bg-transparent hover:text-ink',
    outline: 'border-ink text-ink hover:bg-ink hover:text-cream',
    cream: 'bg-cream text-ink border-cream hover:bg-transparent hover:text-cream',
  }[variant]

  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      className={`group inline-flex items-center gap-2.5 rounded-pill border px-7 py-3.5 text-base font-semibold transition-colors duration-300 ${styles} ${className}`}
    >
      {children}
      <span
        aria-hidden
        className="transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
      >
        →
      </span>
    </a>
  )
}

/* ------------------------------------------------------------------ */
/* Tag — small stack chip                                              */
/* ------------------------------------------------------------------ */

export function Tag({ children, tone = 'ink' }: { children: ReactNode; tone?: 'ink' | 'cream' }) {
  return (
    <span
      className={`rounded-pill border px-3 py-1 text-[13px] font-medium ${
        tone === 'cream' ? 'border-cream/30 text-cream/85' : 'border-ink/25 text-ink/75'
      }`}
    >
      {children}
    </span>
  )
}

/* ------------------------------------------------------------------ */
/* Card — bordered block with an optional offset colour behind it      */
/* ------------------------------------------------------------------ */

export function Card({
  children,
  offset,
  className = '',
  as = 'div',
  href,
}: {
  children: ReactNode
  /** Tailwind bg class for the offset layer, e.g. "bg-lime". */
  offset?: string
  className?: string
  as?: 'div' | 'a'
  href?: string
}) {
  const inner = (
    <div
      className={`relative h-full rounded-card border border-ink bg-cream-2 p-7 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:p-9 ${
        offset ? 'group-hover:-translate-x-1 group-hover:-translate-y-1' : ''
      } ${className}`}
    >
      {children}
    </div>
  )

  const body = (
    <div className="group relative h-full">
      {offset && (
        <span
          aria-hidden
          className={`absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-card border border-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2.5 group-hover:translate-y-2.5 ${offset}`}
        />
      )}
      {inner}
    </div>
  )

  if (as === 'a' && href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className="block h-full">
        {body}
      </a>
    )
  }
  return body
}

/* ------------------------------------------------------------------ */
/* Icons                                                               */
/* ------------------------------------------------------------------ */

export function GithubIcon({ className = 'size-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 0 0 7.86 10.93c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.24 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.4-5.25 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
    </svg>
  )
}

export function LinkedinIcon({ className = 'size-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-.95 1.83-1.95 3.76-1.95C21.4 8.75 22 11.1 22 14.2V21h-4v-6c0-1.43-.03-3.27-2-3.27-2 0-2.3 1.56-2.3 3.17V21h-4V9Z" />
    </svg>
  )
}

export function MailIcon({ className = 'size-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="m3 6.5 9 6.5 9-6.5" />
    </svg>
  )
}

export function ExternalIcon({ className = 'size-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  )
}
