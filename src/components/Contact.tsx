import { profile, socials } from '../data/site'
import { Badge, Button, GithubIcon, LinkedinIcon, MailIcon, Reveal } from './primitives'

const ICONS = {
  GitHub: GithubIcon,
  LinkedIn: LinkedinIcon,
  Email: MailIcon,
}

export function Contact() {
  return (
    <section id="contact" className="bg-surface px-5 py-16 sm:px-8 md:py-24">
      <div className="mx-auto max-w-[1240px]">
        <Reveal>
          <div className="tone-lime rounded-block border border-frame px-6 py-16 text-center md:px-16 md:py-24">
            <Badge>Contact</Badge>

            <h2 className="display mx-auto mt-6 max-w-4xl text-[2.75rem] text-balance sm:text-6xl md:text-7xl">
              Let's build something together.
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-content/70 md:text-xl">
              I'm looking for internships and new-grad engineering roles — mobile, full-stack or
              applied AI. Also happy to talk about a project you're stuck on.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Button href={`mailto:${profile.email}`}>Say hello</Button>
              <Button href={profile.resumeUrl} variant="outline" external>
                Resume
              </Button>
            </div>

            <div className="mt-12 grid gap-6 border-t border-content/20 pt-10 text-left sm:grid-cols-2">
              <div>
                <p className="text-[13px] font-semibold tracking-wide text-content/50 uppercase">
                  Email
                </p>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-1.5 inline-block text-lg font-semibold underline-offset-4 hover:underline md:text-xl"
                >
                  {profile.email}
                </a>
              </div>
              <div>
                <p className="text-[13px] font-semibold tracking-wide text-content/50 uppercase">
                  Phone
                </p>
                <a
                  href={`tel:${profile.phone.replace(/\s/g, '')}`}
                  className="mt-1.5 inline-block text-lg font-semibold underline-offset-4 hover:underline md:text-xl"
                >
                  {profile.phone}
                </a>
              </div>
            </div>

            <div className="mt-10 flex justify-center gap-3">
              {socials.map((s) => {
                const Icon = ICONS[s.label as keyof typeof ICONS]
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="grid size-12 place-items-center rounded-pill border border-content/30 transition-colors duration-300 hover:border-content hover:bg-content hover:text-surface"
                  >
                    {Icon ? <Icon /> : s.label}
                  </a>
                )
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="tone-panel px-5 sm:px-8">
      <div className="mx-auto max-w-[1240px] py-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-on-panel/55">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p>Built with React, Vite &amp; Tailwind</p>
          <a href="#top" className="font-semibold text-on-panel transition-opacity hover:opacity-70">
            Back to top ↑
          </a>
        </div>

        {/* Oversized wordmark, cropped by the footer edge. */}
        <p
          aria-hidden
          className="display mt-10 -mb-4 overflow-hidden text-[clamp(3.5rem,15vw,12rem)] leading-[0.85] text-on-panel/10 select-none"
        >
          {profile.name}
        </p>
      </div>
    </footer>
  )
}
