import { skillGroups } from '../data/site'
import { Heading, Reveal, Section } from './primitives'

export function Stack() {
  return (
    <Section id="skills" tone="ink">
      <Heading
        badge="Skills"
        tone="cream"
        title="What I reach for"
        intro="Roughly ordered by how often I use them. The tools change; the habit of reading the docs before the tutorial doesn't."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={(i % 3) * 0.05}>
            <div className="h-full rounded-card border border-on-panel/15 bg-on-panel/[0.03] p-7 transition-colors duration-400 hover:border-on-panel/40">
              <h3 className="text-xl font-bold">{group.title}</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-pill border border-on-panel/25 px-3.5 py-1.5 text-sm text-on-panel/85"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
