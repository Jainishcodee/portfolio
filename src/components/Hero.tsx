import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import { profile, socials } from '../data/site'
import { GithubIcon, LinkedinIcon, MailIcon } from './primitives'

export function Hero() {
  return (
    <section id="top" className="intro wrap-site">
      <div>
        <p className="status">
          <span />
          Available for projects
        </p>
        <h1>
          {profile.name}
          <span>.</span>
        </h1>
        <p className="pitch">
          I’m a software engineer building <strong>web platforms, mobile apps</strong> and{' '}
          <strong>AI tools</strong> for businesses.
        </p>
        <div className="actions">
          <a href="#projects">
            View projects <ArrowDown size={18} />
          </a>
          <a href="#contact">
            Start a project <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="connections">
          {[GithubIcon, LinkedinIcon, MailIcon].map((Icon, i) => (
            <a key={i} href={socials[i].href} aria-label={socials[i].label}>
              <Icon />
            </a>
          ))}
          <span>
            <MapPin size={15} /> Gujarat, India
          </span>
        </div>
      </div>
      <div className="illustration" aria-hidden>
        <img src="/mac.webp" width="1150" height="1000" alt="" fetchPriority="high" />
        <svg
          viewBox="0 0 500 430"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
        >
          <path d="M65 71l3 26 23 11-26 3-11 24-3-27-23-10 26-4z" fill="#e2f876" />
          <path d="M446 227l6 20 21 6-21 6-6 20-6-20-20-6 20-6z" fill="#ffaccd" />
          <path d="M74 238l4 12 12 4-12 4-4 12-4-12-12-4 12-4z" fill="currentColor" />
          <path strokeLinecap="round" strokeWidth="5" d="M400 80l12-23m3 37 24-15m-18 33 24-1" />
        </svg>
      </div>
    </section>
  )
}
