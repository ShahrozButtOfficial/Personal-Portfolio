"use client"

import { useEffect, useState } from "react"
import { Download } from "lucide-react"
import { hero, site } from "@/lib/data"
import { DeferredHexField } from "./deferred-hex-field"
import { InteractiveName } from "./interactive-name"
import { Magnetic } from "./magnetic"
import { useResume } from "./resume-provider"
import { WordRoll } from "./word-roll"

const d = (s: string) => ({ "--d": s }) as React.CSSProperties

export function Hero() {
  const { open: openResume } = useResume()
  const [hintGone, setHintGone] = useState(false)

  useEffect(() => {
    const hide = () => setHintGone(true)
    window.addEventListener("pointermove", hide, { once: true, passive: true })
    window.addEventListener("scroll", hide, { once: true, passive: true })
    return () => {
      window.removeEventListener("pointermove", hide)
      window.removeEventListener("scroll", hide)
    }
  }, [])

  return (
    <section id="top" className="relative isolate min-h-[100svh] overflow-hidden">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <DeferredHexField variant="hero" />
        <div className="absolute inset-0 bg-gradient-to-b from-midnight/90 via-midnight/80 to-midnight/35 md:hidden" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-midnight via-midnight/85 to-transparent to-75% md:block" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-midnight to-transparent" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-midnight/80 to-transparent" />
      </div>

      <div className="container-page flex min-h-[100svh] flex-col justify-center pb-24 pt-28">
        <p
          className="hero-in inline-flex w-fit items-center gap-2.5 rounded-full border border-line bg-ink/70 px-4 py-1.5 text-sm text-mist backdrop-blur"
          style={d("0.1s")}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
          </span>
          {site.availability}
        </p>

        <h1 className="mt-7 max-w-4xl">
          <span className="sr-only">{site.name}. {hero.tagline}</span>
          <span
            className="block font-display text-[clamp(3.6rem,13vw,9.5rem)] leading-[0.92] tracking-[-0.035em]"
            style={{ perspective: "800px" }}
          >
            <InteractiveName text={site.name} />
          </span>
          <span
            aria-hidden="true"
            className="hero-in mt-6 block font-display text-[clamp(1.5rem,3.4vw,2.6rem)] font-medium leading-[1.2] tracking-tight text-paper/95"
            style={d("0.7s")}
          >
            {hero.lead}
            <WordRoll words={hero.roles} />
          </span>
        </h1>

        <p className="hero-in mt-6 max-w-xl text-lg text-mist" style={d("0.9s")}>
          {hero.intro}
        </p>

        <div className="hero-in mt-9 flex flex-wrap items-center gap-3" style={d("1.1s")}>
          <Magnetic>
            <a
              href="#work"
              className="block rounded-xl bg-paper px-6 py-3.5 text-base font-semibold text-midnight shadow-[0_10px_40px_-12px_var(--brand)]"
            >
              See my work
            </a>
          </Magnetic>
          <Magnetic>
            <button
              onClick={openResume}
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-ink/60 px-6 py-3.5 text-base font-medium backdrop-blur transition-colors hover:border-volt"
            >
              <Download size={18} aria-hidden /> Resume
            </button>
          </Magnetic>
          <a href="#contact" className="px-4 py-3.5 text-base font-medium text-mist transition-colors hover:text-paper">
            Contact me
          </a>
        </div>
      </div>

      {/* scroll cue */}
      <div
        aria-hidden
        className={`pointer-events-none absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 transition-opacity duration-500 md:flex ${
          hintGone ? "opacity-0" : "opacity-100"
        }`}
      >
        <span className="h-10 w-6 rounded-full border border-mist/50 p-1.5">
          <span className="block h-2 w-1.5 animate-bounce rounded-full bg-ice motion-reduce:animate-none mx-auto" />
        </span>
      </div>
      <p
        className={`pointer-events-none absolute bottom-8 right-8 hidden text-sm text-mist/80 transition-opacity duration-500 md:block ${
          hintGone ? "opacity-0" : "opacity-100"
        }`}
      >
        Move your cursor over the grid
      </p>
    </section>
  )
}
