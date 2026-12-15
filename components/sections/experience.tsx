import { cms } from '@/lib/cms'
import { Reveal, SectionLabel, WordReveal } from '@/components/motion-primitives'

export async function Experience() {
  const entries = await cms.getEntries('experiences')
  const experiences = entries
    .filter((entry) => entry.data.status === 'published')
    .sort((first, second) => first.data.order - second.data.order)

  return (
    <section
      id="experiences"
      className="relative mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-40"
    >
      <SectionLabel>Expériences professionnelles</SectionLabel>
      <WordReveal
        as="h2"
        text="Transformer les idées en expériences."
        className="mt-6 max-w-3xl font-heading text-4xl leading-tight text-foreground text-balance sm:text-5xl lg:text-6xl"
      />

      <div className="mt-16 space-y-px overflow-hidden rounded-2xl border border-border/60 bg-border/40">
        {experiences.map((entry, i) => (
          <Reveal key={entry.slug} delay={i * 0.1}>
            <article className="group grid gap-8 bg-card/50 p-8 transition-colors duration-500 hover:bg-card sm:p-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs uppercase tracking-luxe text-gold">
                  {entry.data.period}
                </p>
                <h3 className="mt-4 font-heading text-3xl text-foreground">
                  {entry.data.title}
                </h3>
                <p className="mt-2 text-base font-medium text-sand">
                  {entry.data.org}
                </p>
                <p className="text-sm text-muted-foreground">{entry.data.sub}</p>
              </div>
              <div className="lg:col-span-8">
                {entry.data.intro && (
                  <p className="mb-5 text-sm leading-relaxed text-foreground/80">
                    {entry.data.intro}
                  </p>
                )}
                <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                  {entry.data.missions.map((mission) => (
                    <li
                      key={mission}
                      className="flex gap-3 text-sm leading-relaxed text-foreground/80"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                      {mission}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
