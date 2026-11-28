import { site } from "@/lib/data"

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col items-center justify-between gap-4 py-8 text-sm text-mist md:flex-row">
        <p>
          © {new Date().getFullYear()} {site.fullName}
        </p>
        <p>Built with Next.js, three.js and Framer Motion.</p>
      </div>
    </footer>
  )
}
