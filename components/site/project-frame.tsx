"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"

/**
 * Screenshot in a minimal window frame.
 *  - Mouse hover: the frame tilts toward the cursor and a soft glare follows it.
 *  - Scrolling: the screenshot drifts slightly inside the frame (parallax).
 */
export function ProjectFrame({
  src,
  alt,
  label,
  href,
}: {
  src: string
  alt: string
  label: string
  href?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const shot = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: shot, offset: ["start end", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"])

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || reduce) return
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    el.style.transform = `perspective(1200px) rotateX(${(-(py - 0.5) * 7).toFixed(2)}deg) rotateY(${((px - 0.5) * 9).toFixed(2)}deg)`
    el.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`)
    el.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`)
  }
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = ""
  }

  const frame = (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="group/frame relative overflow-hidden rounded-2xl border border-line bg-ink shadow-[0_30px_80px_-30px_color-mix(in_oklab,var(--brand)_45%,transparent)] transition-transform duration-300 ease-out will-change-transform"
    >
      <div className="flex h-10 items-center gap-3 border-b border-line bg-midnight/60 px-4">
        <span className="flex gap-1.5" aria-hidden>
          <i className="h-2.5 w-2.5 rounded-full bg-line" />
          <i className="h-2.5 w-2.5 rounded-full bg-line" />
          <i className="h-2.5 w-2.5 rounded-full bg-line" />
        </span>
        <span className="mx-auto max-w-[70%] truncate rounded-md bg-ink px-4 py-1 text-xs text-mist">{label}</span>
        <span className="w-9" aria-hidden />
      </div>
      <div ref={shot} className="relative aspect-[1400/710] w-full overflow-hidden">
        <motion.div
          style={reduce ? undefined : { y }}
          className="absolute inset-x-0 -top-[9%] h-[118%]"
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(min-width: 768px) 58vw, 100vw"
            className="object-cover object-top"
          />
        </motion.div>
      </div>
      {/* glare */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/frame:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--gx, 50%) var(--gy, 50%), color-mix(in oklab, var(--glow) 18%, transparent), transparent 60%)",
        }}
      />
    </div>
  )

  if (!href) return frame
  return (
    <a href={href} target="_blank" rel="noreferrer" aria-label={`Open ${label} in a new tab`} className="block">
      {frame}
    </a>
  )
}
