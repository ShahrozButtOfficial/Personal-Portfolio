"use client"

import { motion, useReducedMotion } from "framer-motion"

/** Section title whose words slide up out of a mask when scrolled into view. */
export function SectionHeading({
  id,
  title,
  children,
}: {
  id?: string
  title: string
  children?: React.ReactNode
}) {
  const reduce = useReducedMotion()
  const words = title.split(" ")
  return (
    <div className="max-w-2xl">
      <h2 id={id} className="text-[clamp(2.2rem,5vw,3.6rem)] font-semibold">
        {words.map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
            <motion.span
              className="inline-block"
              initial={reduce ? false : { y: "110%" }}
              whileInView={{ y: "0%" }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.9, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              {w}
              {i < words.length - 1 ? "\u00A0" : ""}
            </motion.span>
          </span>
        ))}
      </h2>
      {children && (
        <motion.p
          className="mt-5 text-lg text-mist"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.p>
      )}
    </div>
  )
}
