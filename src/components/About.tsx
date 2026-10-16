import { certifications, education, profile } from '../data/site'
import { Card, Heading, Reveal, Section } from './primitives'

export function About() {
  return (
    <Section id="about" tone="lime">
      <Heading
        badge="About me"
        title={
          <>
            I build the thing
            <br />
            rather than talk about it.
          </>
        }
      />

      <div className="grid gap-10 md:grid-cols-12 md:gap-12">
        {/* Bio + quick facts */}
        <div className="md:col-span-5">
          <div className="space-y-5">
            {profile.intro.map((para, i) => (
              <Reveal key={i} delay={0.04 * i}>
                <p className="text-lg leading-relaxed text-content/80">{para}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15}>
            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-content/20 pt-8">
              <div>
                <dt className="text-[13px] font-semibold tracking-wide text-content/50 uppercase">
                  Based in
                </dt>
                <dd className="mt-1.5 font-medium">{profile.location}</dd>
              </div>
              <div>
                <dt className="text-[13px] font-semibold tracking-wide text-content/50 uppercase">
                  Timezone
                </dt>
                <dd className="mt-1.5 font-medium">{profile.timezone}</dd>
              </div>
              <div>
                <dt className="text-[13px] font-semibold tracking-wide text-content/50 uppercase">
                  Latest role
                </dt>
                <dd className="mt-1.5 font-medium">Flutter intern @ Ibamma · till Jun 2026</dd>
              </div>
              <div>
                <dt className="text-[13px] font-semibold tracking-wide text-content/50 uppercase">
                  Languages
                </dt>
                <dd className="mt-1.5 font-medium">English, Hindi, Gujarati, basic German</dd>
              </div>
            </dl>
          </Reveal>
        </div>

        {/* Education + certifications card */}
        <Reveal delay={0.1} className="md:col-span-7">
          <Card offset="bg-peri">
            <h3 className="headline text-3xl">Education</h3>

            <ul className="mt-6 space-y-6">
              {education.map((e, i) => (
                <li key={e.school} className="relative pl-7">
                  <span
                    aria-hidden
                    className={`absolute top-2 left-0 size-3 rounded-full ${
                      i === 0 ? 'bg-peri' : 'bg-content/25'
                    }`}
                  />
                  {i < education.length - 1 && (
                    <span
                      aria-hidden
                      className="absolute top-6 bottom-[-1.5rem] left-[5px] w-px bg-content/15"
                    />
                  )}
                  <h4 className="text-lg font-bold">{e.qualification}</h4>
                  <p className="mt-0.5 text-[15px] text-content/60">
                    {e.school} · {e.period}
                  </p>
                  <span className="mt-2 inline-block rounded-pill bg-lime px-3 py-1 text-[13px] font-semibold text-ink">
                    {e.detail}
                  </span>
                </li>
              ))}
            </ul>

            <h3 className="headline mt-10 border-t border-content/15 pt-8 text-3xl">
              Certifications
            </h3>

            <ul className="mt-6 space-y-3.5">
              {certifications.map((c) => (
                <li key={c.name} className="flex gap-3">
                  <span aria-hidden className="mt-1 shrink-0 text-peri">
                    ✦
                  </span>
                  <span>
                    <span className="font-medium">{c.name}</span>
                    <span className="text-content/55"> — {c.issuer}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>
      </div>
    </Section>
  )
}
