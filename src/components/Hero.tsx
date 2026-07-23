import { motion } from 'motion/react'
import { marqueeWords, profile, socials, stats } from '../data/site'
import { Button, GithubIcon, LinkedinIcon, MailIcon } from './primitives'

const ICONS = {
  GitHub: GithubIcon,
  LinkedIn: LinkedinIcon,
  Email: MailIcon,
}

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] as const },
})

export function Hero() {
  const words = [...marqueeWords, ...marqueeWords]

  return (
    <div id="top">
      <div className="px-5 pt-32 pb-16 sm:px-8 md:pt-44 md:pb-24">
        <div className="mx-auto max-w-[1240px]">
          {profile.available && (
            <motion.div {...rise(0)}>
              <span className="inline-flex items-center gap-2.5 rounded-pill border border-ink/25 bg-cream-2 px-4 py-2 text-[13px] font-semibold tracking-wide uppercase">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-peri opacity-70" />
                  <span className="relative inline-flex size-2 rounded-full bg-peri" />
                </span>
                {profile.availableLabel}
              </span>
            </motion.div>
          )}

          <motion.h1
            {...rise(0.08)}
            className="display mt-7 text-[clamp(3.25rem,11vw,9rem)] text-balance"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            {...rise(0.16)}
            className="mt-7 max-w-3xl text-xl leading-[1.45] text-ink/75 md:text-2xl"
          >
            {profile.heroStatement}
          </motion.p>

          <motion.div {...rise(0.24)} className="mt-10 flex flex-wrap items-center gap-5">
            <Button href="#projects">View my work</Button>

            <div className="flex items-center gap-2">
              {socials.map((s) => {
                const Icon = ICONS[s.label as keyof typeof ICONS]
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    title={s.handle}
                    className="grid size-12 place-items-center rounded-pill border border-ink/25 transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-cream"
                  >
                    {Icon ? <Icon /> : s.label}
                  </a>
                )
              })}
            </div>
          </motion.div>

          <motion.p {...rise(0.32)} className="mt-9 flex items-center gap-2 text-[15px] text-ink/60">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.7}
              aria-hidden
              className="size-4"
            >
              <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            {profile.location}
          </motion.p>
        </div>
      </div>

      {/* Dark stats band */}
      <div className="bg-ink px-5 text-cream sm:px-8">
        <dl className="mx-auto grid max-w-[1240px] grid-cols-2 gap-y-8 py-12 md:grid-cols-4 md:py-14">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="display text-5xl md:text-6xl">{s.value}</dt>
              <dd className="mt-2 text-sm text-cream/60">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Tech ticker */}
      <div className="marquee-host overflow-hidden border-b border-ink/15 bg-lime py-3.5">
        <div className="animate-marquee flex w-max gap-7 whitespace-nowrap">
          {words.map((w, i) => (
            <span key={i} className="flex items-center gap-7 text-sm font-semibold">
              {w}
              <span aria-hidden className="size-1.5 rounded-full bg-ink/40" />
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
