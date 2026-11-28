"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion } from "framer-motion"
import { Menu, X } from "lucide-react"
import { navLinks, site } from "@/lib/data"
import { useResume } from "./resume-provider"
import { ThemeToggle } from "./theme-toggle"

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState<string>("")
  const { open: openResume } = useResume()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    navLinks.forEach((l) => {
      const el = document.getElementById(l.id)
      if (el) io.observe(el)
    })
    const top = document.getElementById("top")
    if (top) io.observe(top)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : ""
    return () => {
      document.documentElement.style.overflow = ""
    }
  }, [menuOpen])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
          scrolled ? "border-b border-line/70 bg-midnight/75 backdrop-blur-xl" : "border-b border-transparent"
        }`}
      >
        <div className="container-page flex h-16 items-center justify-between">
          <a href="#top" className="flex items-center gap-3" aria-label={`${site.name}, back to top`}>
            <Image src="/logo-mark.webp" alt="" width={36} height={36} priority className="h-9 w-9" />
            <span className="font-display text-lg font-semibold tracking-tight">{site.name}</span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {navLinks.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                aria-current={active === l.id ? "true" : undefined}
                className={`relative rounded-lg px-3.5 py-2 text-[0.95rem] transition-colors ${
                  active === l.id ? "text-paper" : "text-mist hover:text-paper"
                }`}
              >
                {l.label}
                {active === l.id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-3.5 -bottom-px h-px bg-ice"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  />
                )}
              </a>
            ))}
            <button
              onClick={openResume}
              className="ml-3 rounded-lg border border-line bg-ink/60 px-4 py-2 text-[0.95rem] font-medium transition-colors hover:border-volt hover:text-paper"
            >
              Resume
            </button>
            <ThemeToggle className="ml-2" />
          </nav>

          <div className="flex items-center gap-1 md:hidden">
            <ThemeToggle />
            <button
              onClick={() => setMenuOpen(true)}
              className="rounded-lg p-2 text-mist hover:text-paper"
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <Menu size={24} aria-hidden />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-midnight/95 px-6 pb-10 pt-4 backdrop-blur-xl md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="flex h-12 items-center justify-between">
              <span className="font-display text-lg font-semibold">{site.name}</span>
              <button onClick={() => setMenuOpen(false)} className="rounded-lg p-2 text-mist" aria-label="Close menu">
                <X size={24} aria-hidden />
              </button>
            </div>
            <nav aria-label="Mobile" className="mt-10 flex flex-1 flex-col gap-1">
              {navLinks.map((l, i) => (
                <motion.a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-line/60 py-4 font-display text-3xl font-semibold tracking-tight"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.05 }}
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>
            <button
              onClick={() => {
                setMenuOpen(false)
                openResume()
              }}
              className="rounded-xl bg-paper py-4 text-center text-lg font-semibold text-midnight"
            >
              View resume
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
