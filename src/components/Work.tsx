import { experience } from '../data/site'
import { Card, Heading, Reveal, Section, Tag } from './primitives'

export function Work() {
  return (
    <Section id="experience">
      <Heading badge="Experience" title="Where I've shipped" />

      <div className="space-y-8 md:space-y-10">
        {experience.map((job, i) => (
          <Reveal key={job.company} delay={i * 0.05}>
            <div className="grid gap-4 md:grid-cols-12 md:gap-8">
              {/* Timeline rail */}
              <div className="md:col-span-3 md:pt-9 md:text-right">
                <p className="text-[15px] font-semibold">{job.period}</p>
                <p className="mt-1 text-sm text-content/55">{job.location}</p>
              </div>

              {/* The marker sits on this column's left border, clear of the dates. */}
              <div className="relative md:col-span-9 md:border-l md:border-content/15 md:pl-8">
                <span
                  aria-hidden
                  className="absolute top-10 -left-[7px] hidden size-3.5 rounded-full border-2 border-peri bg-surface md:block"
                />
                <Card offset={i === 0 ? 'bg-lime' : 'bg-pink'}>
                  <h3 className="headline text-3xl md:text-4xl">{job.role}</h3>
                  <p className="mt-1.5 text-xl font-semibold text-peri">{job.company}</p>

                  <p className="mt-5 text-lg leading-relaxed text-content/75">{job.summary}</p>

                  <ul className="mt-6 space-y-3">
                    {job.points.map((point) => (
                      <li key={point} className="flex gap-3 leading-relaxed text-content/75">
                        <span
                          aria-hidden
                          className="mt-2.5 size-1.5 shrink-0 rounded-full bg-peri"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap gap-2 border-t border-content/15 pt-6">
                    {job.stack.map((s) => (
                      <Tag key={s}>{s}</Tag>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
