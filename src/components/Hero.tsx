import '@fontsource/anton/latin-400.css'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react'
import { useRef } from 'react'
import { profile, socials } from '../data/site'
import { Arcade } from './Arcade'
import './hero.css'

export function Hero() {
  const hero = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] })
  const reduced = useReducedMotion()
  const shift = useTransform(scrollYProgress, [0, 1], ['0%', '-44%'])
  const back = useTransform(scrollYProgress, [0, 1], ['0%', '44%'])
  return (
    <>
      <section id="top" className="stage" ref={hero}>
        <h1 aria-label={profile.name}>
          {profile.name.split(' ').map((part, i) => (
            <motion.span key={part} style={{ x: reduced ? 0 : i ? back : shift }} aria-hidden>
              {part.split('').map((char, n) => (
                <b key={n} style={{ animationDelay: (n + i * 7) * 0.045 + 's' }}>
                  {char}
                </b>
              ))}
            </motion.span>
          ))}
        </h1>
        <Arcade />
        <div className="bio">
          <p className="status">
            <span />
            Available for projects
          </p>
          <p>Software engineer building web experiences, mobile apps and AI tools.</p>
          <a className="work-link" href="#projects">
            Explore work <ArrowDown size={19} />
          </a>
        </div>
        <div className="outbound">
          {socials.slice(0, 2).map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
              {s.label} <ArrowUpRight size={17} />
            </a>
          ))}
        </div>
      </section>
      <div className="ribbon" aria-hidden>
        <div className="animate-marquee">
          {[0, 1].map((i) => (
            <div key={i}>
              {['Web development', 'Mobile apps', 'Applied AI', 'Data analytics', 'UI design'].map(
                (t) => (
                  <span key={t}>
                    {t}
                    <i>✳</i>
                  </span>
                ),
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
