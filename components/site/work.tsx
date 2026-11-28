import { ArrowUpRight, Github } from "lucide-react"
import Image from "next/image"
import { featuredProjects, moreProjects, type Project } from "@/lib/data"
import { ProjectFrame } from "./project-frame"
import { Reveal } from "./reveal"
import { SectionHeading } from "./section-heading"

function LinkButtons({ p }: { p: Project }) {
  return (
    <div className="mt-7 flex flex-wrap items-center gap-3">
      {p.live && (
        <a
          href={p.live}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg bg-paper px-4 py-2.5 text-sm font-semibold text-midnight transition-transform hover:-translate-y-0.5"
        >
          Live site <ArrowUpRight size={16} aria-hidden />
        </a>
      )}
      {p.source && (
        <a
          href={p.source}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2.5 text-sm font-medium transition-colors hover:border-volt"
        >
          <Github size={16} aria-hidden /> Source
        </a>
      )}
    </div>
  )
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
      {tags.map((t) => (
        <li key={t} className="rounded-md border border-line px-2.5 py-1 text-[0.8rem] leading-5 text-mist">
          {t}
        </li>
      ))}
    </ul>
  )
}

export function Work() {
  return (
    <section id="work" className="section-pad scroll-mt-16" aria-labelledby="work-title">
      <div className="container-page">
        <SectionHeading id="work-title" title="Selected work">
          Products across web, mobile and desktop, from a booking platform with payments to an app that scores news
          credibility.
        </SectionHeading>

        <div className="mt-16 space-y-24 md:mt-20 md:space-y-32">
          {featuredProjects.map((p, i) => (
            <article key={p.slug} className="grid items-start gap-8 md:grid-cols-12 md:gap-12">
              <Reveal className={`md:sticky md:top-28 md:col-span-7 ${i % 2 ? "md:order-2" : ""}`} y={50}>
                <ProjectFrame
                  src={p.image}
                  alt={p.imageAlt}
                  label={p.frameLabel}
                  href={p.live}
                />
              </Reveal>
              <Reveal className={`md:col-span-5 ${i % 2 ? "md:order-1" : ""}`} delay={0.15}>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-3xl font-semibold md:text-4xl">{p.title}</h3>
                  <span className="shrink-0 text-sm text-mist">{p.year}</span>
                </div>
                <p className="mt-4 text-mist">{p.summary}</p>
                {p.points && (
                  <ul className="hex-list mt-5 space-y-3 text-[0.97rem] text-paper/90">
                    {p.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                )}
                <div className="mt-6">
                  <Tags tags={p.tags} />
                </div>
                <LinkButtons p={p} />
              </Reveal>
            </article>
          ))}
        </div>

        <div className="mt-28 md:mt-36">
          <h3 className="text-2xl font-semibold md:text-3xl">More projects</h3>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {moreProjects.map((p, idx) => {
              const href = p.live ?? p.source
              return (
                <Reveal as="li" delay={idx * 0.08} y={24} key={p.slug} className="group relative grid gap-5 py-7 transition-colors hover:bg-ink/50 md:grid-cols-[11rem_1fr_auto] md:items-center md:gap-8 md:px-4">
                  <div className="relative aspect-[16/10] w-full md:w-44">
                    <Image
                      src={p.image}
                      alt={p.imageAlt}
                      fill
                      sizes="(min-width: 768px) 176px, calc(100vw - 3rem)"
                      className="rounded-lg border border-line object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <h4 className="font-display text-xl font-semibold tracking-tight">
                        <a
                          href={href}
                          target="_blank"
                          rel="noreferrer"
                          className="after:absolute after:inset-0 after:content-['']"
                        >
                          {p.title}
                        </a>
                      </h4>
                      <span className="text-sm text-mist">{p.year}</span>
                    </div>
                    <p className="mt-2 max-w-2xl text-[0.97rem] text-mist">{p.summary}</p>
                    <div className="mt-4">
                      <Tags tags={p.tags} />
                    </div>
                  </div>
                  <span className="hidden items-center gap-1.5 text-sm font-medium text-mist transition-colors group-hover:text-paper md:inline-flex">
                    {p.live ? "Live site" : "Source"} <ArrowUpRight size={16} aria-hidden />
                  </span>
                </Reveal>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
