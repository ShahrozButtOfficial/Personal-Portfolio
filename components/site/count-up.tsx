"use client"

import { useEffect, useRef, useState } from "react"
import { useInView } from "framer-motion"

/** Counts from 0 to `to` once scrolled into view. Shows the final value without JS or with reduced motion. */
export function CountUp({ to, decimals = 2, suffix = "" }: { to: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" })
  const [val, setVal] = useState(to)
  const armed = useRef(false)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    armed.current = true
    setVal(0)
  }, [])

  useEffect(() => {
    if (!inView || !armed.current) return
    const start = performance.now()
    const dur = 1800
    let raf = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur)
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
      setVal(to * eased)
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, to])

  return (
    <span ref={ref} className="tabular-nums">
      {val.toFixed(decimals)}
      {suffix}
    </span>
  )
}
