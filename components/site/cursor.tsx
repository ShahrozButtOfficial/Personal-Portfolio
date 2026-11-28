"use client"

import { useEffect, useRef } from "react"

/**
 * Desktop-only cursor extras: a soft light that trails the pointer across the
 * page and a ring that grows over interactive elements. The native cursor is
 * left untouched. Disabled on touch devices and for reduced motion.
 */
export function Cursor() {
  const glow = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!fine || reduce) return
    const g = glow.current!
    const r = ring.current!
    g.style.display = r.style.display = "block"

    let tx = window.innerWidth / 2
    let ty = window.innerHeight / 2
    let gx = tx
    let gy = ty
    let rx = tx
    let ry = ty
    let raf = 0

    const onMove = (e: PointerEvent) => {
      tx = e.clientX
      ty = e.clientY
      const el = e.target as Element | null
      const hover = !!el?.closest("a, button, [role='button'], summary, [data-cursor]")
      const text = !!el?.closest("input, textarea")
      r.dataset.hover = String(hover)
      r.style.opacity = text ? "0" : "1"
    }
    const tick = () => {
      gx += (tx - gx) * 0.08
      gy += (ty - gy) * 0.08
      rx += (tx - rx) * 0.22
      ry += (ty - ry) * 0.22
      g.style.transform = `translate3d(${gx}px, ${gy}px, 0)`
      r.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
      raf = requestAnimationFrame(tick)
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    raf = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener("pointermove", onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={glow} className="cursor-glow" style={{ display: "none" }} aria-hidden />
      <div ref={ring} className="cursor-ring" style={{ display: "none" }} aria-hidden />
    </>
  )
}
