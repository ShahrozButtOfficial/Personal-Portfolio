"use client"

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Download, ExternalLink, X } from "lucide-react"
import { site } from "@/lib/data"

const ResumeContext = createContext<{ open: () => void }>({ open: () => {} })

export const useResume = () => useContext(ResumeContext)

/**
 * Provides `open()` for any Resume button on the page.
 * Desktop browsers get an in-page viewer; phones (which cannot render PDFs
 * inside iframes reliably) open the PDF in a new tab instead.
 */
export function ResumeProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const returnFocus = useRef<HTMLElement | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  const open = useCallback(() => {
    const narrow = window.matchMedia("(max-width: 767px)").matches
    const canInline = (navigator as Navigator & { pdfViewerEnabled?: boolean }).pdfViewerEnabled !== false
    if (narrow || !canInline) {
      window.open(site.resume, "_blank", "noopener,noreferrer")
      return
    }
    returnFocus.current = document.activeElement as HTMLElement | null
    setIsOpen(true)
  }, [])

  const close = useCallback(() => {
    setIsOpen(false)
    returnFocus.current?.focus()
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close()
    document.addEventListener("keydown", onKey)
    document.documentElement.style.overflow = "hidden"
    closeRef.current?.focus()
    return () => {
      document.removeEventListener("keydown", onKey)
      document.documentElement.style.overflow = ""
    }
  }, [isOpen, close])

  return (
    <ResumeContext.Provider value={{ open }}>
      {children}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-title"
          >
            <div className="absolute inset-0 bg-midnight/85 backdrop-blur-md" onClick={close} />
            <motion.div
              className="relative flex h-full max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-line bg-ink shadow-2xl"
              initial={{ y: 24, scale: 0.97 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 16, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
            >
              <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3">
                <h2 id="resume-title" className="text-lg font-semibold">
                  Resume
                </h2>
                <div className="flex items-center gap-2">
                  <a
                    href={site.resume}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-mist transition-colors hover:text-paper"
                  >
                    <ExternalLink size={16} aria-hidden /> Open in new tab
                  </a>
                  <a
                    href={site.resume}
                    download
                    className="inline-flex items-center gap-2 rounded-lg bg-paper px-3.5 py-2 text-sm font-semibold text-midnight transition-opacity hover:opacity-90"
                  >
                    <Download size={16} aria-hidden /> Download
                  </a>
                  <button
                    ref={closeRef}
                    onClick={close}
                    className="rounded-lg p-2 text-mist transition-colors hover:text-paper"
                    aria-label="Close resume"
                  >
                    <X size={20} aria-hidden />
                  </button>
                </div>
              </div>
              <iframe src={`${site.resume}#toolbar=0&view=FitH`} title="Resume PDF" className="h-full w-full flex-1 bg-white" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </ResumeContext.Provider>
  )
}
