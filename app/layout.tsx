import type { Metadata, Viewport } from "next"
import Script from "next/script"
import "@fontsource-variable/bricolage-grotesque/wdth.css"
import "@fontsource-variable/instrument-sans/index.css"
import "./globals.css"
import { site } from "@/lib/data"

const title = `${site.name} | Software Engineer, Cloud, Web and ML`
const description =
  "Software engineer at Systems Limited building cloud applications with React, C# and Azure, with NLP research on fake-news detection. Projects, experience and resume."

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? site.url),
  title,
  description,
  applicationName: `${site.name} Portfolio`,
  authors: [{ name: site.fullName, url: site.url }],
  keywords: [
    "Shahroz Butt",
    "software engineer",
    "full-stack developer",
    "React",
    "Next.js",
    "Azure",
    "C#",
    "machine learning",
    "NLP",
    "portfolio",
  ],
  openGraph: {
    type: "website",
    url: "/",
    title,
    description,
    siteName: `${site.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#050b18" },
    { media: "(prefers-color-scheme: light)", color: "#f3f6fe" },
  ],
  colorScheme: "dark light",
}

// Runs before first paint so there is never a flash of the wrong theme.
// Default is dark (the brand look); a saved choice always wins.
const themeScript = `try{var t=localStorage.getItem("theme");document.documentElement.dataset.theme=t==="light"?"light":"dark"}catch(e){document.documentElement.dataset.theme="dark"}`

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  alternateName: site.name,
  jobTitle: "Software Engineer",
  url: site.url,
  email: `mailto:${site.email}`,
  worksFor: { "@type": "Organization", name: "Systems Limited" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Central Punjab" },
  sameAs: [site.github, site.linkedin],
  knowsAbout: ["React", "TypeScript", "Azure", "C#", "Python", "Machine learning", "Natural language processing"],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: themeScript }}
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  )
}
