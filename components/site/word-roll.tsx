"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"

/** Cycles through short phrases with a vertical slide. Static for reduced motion. */
export function WordRoll({ words }: { words: readonly string[] }) {
  const [i, setI] = useState(0)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = setInterval(() => setI((n) => (n + 1) % words.length), 2600)
    return () => clearInterval(id)
  }, [words.length])

  return (
    <span className="relative block h-[1.2em] overflow-hidden" aria-hidden="true">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[i]}
          className="grad-text absolute left-0 top-0 block whitespace-nowrap"
          initial={{ y: "105%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-105%", opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
