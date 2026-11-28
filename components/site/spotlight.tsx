"use client"

import type { ElementType } from "react"

/** Card that lights up around the cursor (see .spotlight in globals.css). */
export function Spotlight({
  as = "div",
  className = "",
  children,
}: {
  as?: "div" | "li"
  className?: string
  children: React.ReactNode
}) {
  const Comp = as as ElementType
  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`)
  }
  return (
    <Comp onPointerMove={onMove} className={`spotlight ${className}`}>
      {children}
    </Comp>
  )
}
