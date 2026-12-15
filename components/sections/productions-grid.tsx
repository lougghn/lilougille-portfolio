'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'motion/react'
import { Reveal, SectionLabel } from '@/components/motion-primitives'

type Category =
  | 'Communication'
  | 'Événementiel'
  | 'Création de contenu'
  | 'Vidéo'
  | 'Branding'
  | 'Supports print'
  | 'Réseaux sociaux'
  | 'Affiches'
  | 'Publicité'
  | 'Prévention'

type Project = {
  title: string
  org: string
  img: string
  layout: 'portrait' | 'landscape'
  categories: Category[]
}

const filters: ('Tout' | Category)[] = [
  'Tout',
  'Affiches',
  'Publicité',
  'Prévention',
  'Communication',
  'Branding',
  'Supports print',
]

export function ProductionsGrid({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<'Tout' | Category>('Tout')

  const filtered = useMemo(
    () =>
      active === 'Tout'
        ? projects
        : projects.filter((project) => project.categories.includes(active)),
    [active, projects],
  )

  return (
    <section
      id="productions"
      className="relative mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-40"
    >
      <SectionLabel>Mes productions</SectionLabel>
      <h2 className="mt-6 max-w-3xl font-heading text-4xl leading-tight text-foreground text-balance sm:text-5xl lg:text-6xl">
        Une sélection de réalisations
      </h2>

      <div className="mt-10 flex flex-wrap gap-2.5">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActive(filter)}
            aria-pressed={active === filter}
            className={`rounded-full border px-4 py-2 text-xs uppercase tracking-luxe transition-colors duration-300 ${
              active === filter
                ? 'border-gold bg-gold text-accent-foreground'
                : 'border-border/60 text-muted-foreground hover:border-gold/50 hover:text-foreground'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <motion.div layout className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.article
              key={project.title}
              layout
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-2xl border border-border/60"
            >
              <div
                className={`relative overflow-hidden ${
                  project.layout === 'landscape'
                    ? 'aspect-[4/3]'
                    : 'aspect-[210/297]'
                }`}
              >
                <Image
                  src={project.img}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {project.layout === 'portrait' && (
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent opacity-90" />
                )}
              </div>
              <div
                className={
                  project.layout === 'landscape'
                    ? 'p-6'
                    : 'absolute inset-x-0 bottom-0 p-6'
                }
              >
                <div className="flex flex-wrap gap-1.5">
                  {project.categories.map((category) => (
                    <span
                      key={category}
                      className="rounded-full bg-gold/15 px-2.5 py-0.5 text-[10px] uppercase tracking-wide text-gold"
                    >
                      {category}
                    </span>
                  ))}
                </div>
                <h3 className="mt-3 font-heading text-xl text-foreground">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground">{project.org}</p>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      <Reveal className="mt-12">
        <p className="text-sm italic text-muted-foreground">
          Affiches · réels · vidéos · flyers · plans de communication ·
          présentations · projets académiques — d&apos;autres réalisations sont
          dévoilées dans les coulisses.
        </p>
      </Reveal>
    </section>
  )
}
