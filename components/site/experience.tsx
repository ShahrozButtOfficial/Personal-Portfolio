"use client"

import { useRef } from "react"
import { motion, useScroll, useSpring } from "framer-motion"
import { education, experience } from "@/lib/data"
import { SectionHeading } from "./section-heading"

export function Experience() {
  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 55%"] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 })

  return (
    <section id="experience" className="section-pad scroll-mt-16" aria-labelledby="experience-title">
      <div className="container-page grid gap-12 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <SectionHeading id="experience-title" title="Experience">
              Where I've worked, and what I studied.
            </SectionHeading>
          </div>
        </div>

        <div className="md:col-span-8">
          <ol ref={listRef} className="relative space-y-14">
            {/* spine */}
            <span aria-hidden className="absolute bottom-2 left-[7px] top-2 w-px bg-line" />
            <motion.span
              aria-hidden
              className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-gradient-to-b from-volt to-ice"
              style={{ scaleY: fill }}
            />

            {experience.map((item) => (
              <li key={item.org} className="relative pl-10">
                <span
                  aria-hidden
                  className={`absolute left-0 top-2 ${item.current ? "drop-shadow-[0_0_8px_rgba(107,228,255,0.9)]" : ""}`}
                >
                  <span className={`hex-clip block h-[18px] w-[16px] ${item.current ? "bg-ice" : "bg-volt"}`} />
                </span>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <h3 className="text-2xl font-semibold">{item.org}</h3>
                  <span className="text-sm text-mist">{item.period}</span>
                </div>
                <p className="mt-1 text-lg text-paper/90">{item.role}</p>
                <ul className="hex-list mt-5 space-y-3 text-[0.97rem] text-mist">
                  {item.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                {item.stack && (
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                    {item.stack.map((s) => (
                      <li key={s} className="rounded-md border border-line px-2.5 py-1 text-[0.8rem] leading-5 text-mist">
                        {s}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}

            <li className="relative pl-10">
              <span aria-hidden className="hex-clip absolute left-0 top-2 h-[18px] w-[16px] bg-mist/60" />
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <h3 className="text-2xl font-semibold">{education.school}</h3>
                <span className="text-sm text-mist">{education.period}</span>
              </div>
              <p className="mt-1 text-lg text-paper/90">
                {education.degree}, GPA {education.gpa}
              </p>
              <p className="mt-4 max-w-xl text-[0.97rem] text-mist">
                Coursework: {education.courses.join(", ")}.
              </p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  )
}
