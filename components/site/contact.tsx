"use client"

import { useRef, useState } from "react"
import { Check, Copy, Download, Loader2 } from "lucide-react"
import { site } from "@/lib/data"
import { DeferredHexField } from "./deferred-hex-field"
import { Magnetic } from "./magnetic"
import { Reveal } from "./reveal"
import { useResume } from "./resume-provider"
import { SectionHeading } from "./section-heading"

type Status = "idle" | "sending" | "success" | "error"

const field =
  "w-full rounded-xl border border-line bg-midnight/70 px-4 py-3 text-base text-paper placeholder:text-mist/60 transition-colors focus:border-volt focus:outline-none focus:ring-2 focus:ring-volt/30 disabled:opacity-60"

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  )
}
function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}

export function Contact() {
  const { open: openResume } = useResume()
  const formRef = useRef<HTMLFormElement>(null)
  const [status, setStatus] = useState<Status>("idle")
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      /* clipboard blocked: the mailto link still works */
    }
  }

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus("sending")
    const fd = new FormData(e.currentTarget)
    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: fd.get("name"),
          email: fd.get("email"),
          message: fd.get("message"),
          _gotcha: fd.get("_gotcha"),
        }),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus("success")
      formRef.current?.reset()
    } catch {
      setStatus("error")
    }
  }

  return (
    <section id="contact" className="section-pad relative isolate scroll-mt-16 overflow-hidden" aria-labelledby="contact-title">
      <div aria-hidden className="absolute inset-0 -z-10">
        <DeferredHexField variant="footer" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-midnight to-transparent" />
        <div className="absolute inset-0 bg-midnight/55" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-midnight to-transparent" />
      </div>
      <div className="container-page">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <SectionHeading id="contact-title" title="Let's build something together">
              I'm open to full-time roles and selected freelance projects in web, cloud and machine learning. Email is
              the fastest way to reach me.
            </SectionHeading>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href={`mailto:${site.email}`}
                  className="block break-all rounded-xl bg-paper px-5 py-3.5 text-base font-semibold text-midnight shadow-[0_10px_40px_-12px_var(--brand)]"
                >
                  {site.email}
                </a>
              </Magnetic>
              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-3.5 text-base font-medium transition-colors hover:border-volt"
                aria-live="polite"
              >
                {copied ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />}
                {copied ? "Copied" : "Copy email"}
              </button>
            </div>

            <ul className="mt-8 space-y-3 text-base">
              <li>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 text-mist transition-colors hover:text-paper"
                >
                  <LinkedInIcon /> LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 text-mist transition-colors hover:text-paper"
                >
                  <GitHubIcon /> GitHub
                </a>
              </li>
              <li>
                <button
                  onClick={openResume}
                  className="inline-flex items-center gap-3 text-mist transition-colors hover:text-paper"
                >
                  <Download size={18} aria-hidden /> Resume (PDF)
                </button>
              </li>
            </ul>
          </div>

          <form
            ref={formRef}
            onSubmit={onSubmit}
            className="grid gap-5 rounded-2xl border border-line bg-ink/80 p-6 backdrop-blur-md sm:p-8 lg:col-span-7"
          >
            <h3 className="text-2xl font-semibold">Send a message</h3>

            <label className="grid gap-2">
              <span className="text-sm font-medium text-mist">Name</span>
              <input name="name" required autoComplete="name" placeholder="Your name" className={field} disabled={status === "sending"} />
            </label>
            <label className="grid gap-2">
              <span className="text-sm font-medium text-mist">Email</span>
              <input name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={field} disabled={status === "sending"} />
            </label>
            <label className="grid gap-2">
              <span className="text-sm font-medium text-mist">Message</span>
              <textarea
                name="message"
                required
                rows={5}
                placeholder="Tell me about the role or project."
                className={`${field} resize-y`}
                disabled={status === "sending"}
              />
            </label>

            {/* honeypot: hidden from people, filled by bots */}
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

            <div aria-live="polite" className="min-h-0">
              {status === "success" && (
                <p className="rounded-xl border border-signal/30 bg-signal/10 px-4 py-3 text-[0.97rem] text-signal">
                  Message sent. I'll reply to the email you provided.
                </p>
              )}
              {status === "error" && (
                <p role="alert" className="rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-[0.97rem] text-danger">
                  The message didn't send. Check your connection and try again, or email{" "}
                  <a href={`mailto:${site.email}`} className="underline">
                    {site.email}
                  </a>{" "}
                  directly.
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-volt px-6 py-3.5 text-base font-semibold text-midnight transition-[transform,opacity] hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-60 sm:w-fit"
            >
              {status === "sending" && <Loader2 size={18} className="animate-spin motion-reduce:animate-none" aria-hidden />}
              {status === "sending" ? "Sending" : "Send message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
