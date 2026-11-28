import { about, skills } from "@/lib/data"
import Image from "next/image"
import { Reveal } from "./reveal"
import { SectionHeading } from "./section-heading"
import { Spotlight } from "./spotlight"

export function About() {
  return (
    <section id="about" className="section-pad scroll-mt-16" aria-labelledby="about-title">
      <div className="container-page">
        <div className="grid items-center gap-14 md:grid-cols-12 md:gap-16">
          {/* hexagon portrait */}
          <div className="md:col-span-4">
            <div className="relative mx-auto aspect-[0.866] w-60 sm:w-72 md:w-full md:max-w-xs">
              <div className="hex-clip absolute inset-0 bg-gradient-to-br from-volt via-ice to-volt" />
              <div className="hex-clip absolute inset-0 scale-[0.965] overflow-hidden bg-ink">
                <Image
                  src="/shahroz.webp"
                  alt="Portrait of Shahroz Butt in a gray suit and navy tie"
                  width={900}
                  height={824}
                  sizes="(min-width: 768px) 320px, (min-width: 640px) 288px, 240px"
                  loading="lazy"
                  className="h-full w-full object-cover object-[50%_20%]"
                />
              </div>
              <div
                aria-hidden
                className="hex-clip absolute -inset-10 -z-10 scale-110 bg-volt/15 blur-3xl"
              />
            </div>
          </div>

          <div className="md:col-span-8">
            <SectionHeading id="about-title" title="About" />
            <div className="mt-8 max-w-prose space-y-5 text-lg text-paper/90">
              {about.paragraphs.map((p, i) => (
                <Reveal key={p} delay={i * 0.12} y={20}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <dl className="mt-24 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {about.focus.map((f) => (
            <Spotlight key={f.title} className="bg-midnight p-7 transition-colors hover:bg-ink">
              <dt className="font-display text-xl font-semibold tracking-tight">{f.title}</dt>
              <dd className="mt-3 text-[0.97rem] text-mist">{f.text}</dd>
            </Spotlight>
          ))}
        </dl>

        <div className="mt-24">
          <h3 className="text-2xl font-semibold md:text-3xl">Skills</h3>
          <dl className="mt-8 divide-y divide-line border-y border-line">
            {skills.map((s) => (
              <div key={s.group} className="group grid gap-3 py-5 transition-colors hover:bg-ink/50 md:grid-cols-[13rem_1fr] md:gap-8 md:px-3">
                <dt className="font-medium text-paper transition-colors group-hover:text-ice">{s.group}</dt>
                <dd className="text-mist">{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
