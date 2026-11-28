"use client"

import { useEffect, useRef, useState, type ComponentType } from "react"

type Variant = "hero" | "footer"
type Scene = ComponentType<{ variant?: Variant }>

export function DeferredHexField({ variant }: { variant: Variant }) {
  const hostRef = useRef<HTMLDivElement>(null)
  const [HexField, setHexField] = useState<Scene | null>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    let cancelled = false
    let loadTimeout: number | undefined
    let observer: IntersectionObserver | undefined
    const load = () => {
      loadTimeout = window.setTimeout(() => {
        import("./hex-field").then(({ default: Component }) => {
          if (!cancelled) setHexField(() => Component)
        })
      }, 700)
    }

    if (!("IntersectionObserver" in window)) {
      load()
    } else {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return
          observer?.disconnect()
          load()
        },
        { rootMargin: "200px" },
      )
      observer.observe(host)
    }

    return () => {
      cancelled = true
      observer?.disconnect()
      if (loadTimeout !== undefined) window.clearTimeout(loadTimeout)
    }
  }, [])

  return (
    <div ref={hostRef} className="absolute inset-0" aria-hidden="true">
      {HexField && <HexField variant={variant} />}
    </div>
  )
}
