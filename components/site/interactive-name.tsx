"use client"

import { useEffect, useRef } from "react"

/**
 * Big name where every letter reacts to the cursor: letters near the pointer
 * grow heavier and wider (variable-font axes) and lift slightly.
 */
export function InteractiveName({ text }: { text: string }) {
  const root = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const el = root.current
    if (!fine || reduce || !el) return
    const letters = Array.from(el.querySelectorAll<HTMLElement>("[data-l]"))
    let ready = false
    const t = setTimeout(() => (ready = true), 1600) // wait for the intro animation

    const onMove = (e: PointerEvent) => {
      if (!ready) return
      const radius = 300
      for (const l of letters) {
        const r = l.getBoundingClientRect()
        const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2))
        const k = Math.max(0, 1 - d / radius)
        const wght = Math.round(680 + 120 * k)
        const wdth = Math.round(90 + 10 * k)
        l.style.fontVariationSettings = `"wght" ${wght}, "wdth" ${wdth}`
        l.style.transform = `translateY(${(-10 * k).toFixed(1)}px)`
        l.style.color = k > 0.45 ? "var(--glow)" : ""
      }
    }
    const onLeave = () => {
      for (const l of letters) {
        l.style.fontVariationSettings = ""
        l.style.transform = ""
        l.style.color = ""
      }
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    document.addEventListener("pointerleave", onLeave)
    return () => {
      clearTimeout(t)
      window.removeEventListener("pointermove", onMove)
      document.removeEventListener("pointerleave", onLeave)
    }
  }, [])

  const words = text.split(" ")
  let i = 0
  return (
    <span ref={root} aria-hidden="true" className="block">
      {words.map((w, wi) => (
        <span key={wi} className="inline-block whitespace-nowrap md:block">
          {Array.from(w).map((ch) => {
            const idx = i++
            return (
              <span key={idx} data-l className="name-letter" style={{ "--i": idx } as React.CSSProperties}>
                {ch}
              </span>
            )
          })}
          {wi < words.length - 1 && <span className="inline-block w-[0.22em] md:hidden" />}
        </span>
      ))}
    </span>
  )
}
