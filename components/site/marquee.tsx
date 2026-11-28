import { skills } from "@/lib/data"

function Row({ items, reverse = false, speed = 45 }: { items: string[]; reverse?: boolean; speed?: number }) {
  const loop = [...items, ...items]
  return (
    <div className="marquee overflow-hidden py-3" data-cursor>
      <div className={`marquee-track ${reverse ? "reverse" : ""}`} style={{ "--speed": `${speed}s` } as React.CSSProperties}>
        {loop.map((t, i) => (
          <span key={i} className="flex items-center whitespace-nowrap font-display text-2xl font-semibold tracking-tight text-paper/80 md:text-3xl">
            {t}
            <span aria-hidden className="hex-clip mx-8 h-3 w-[0.65rem] bg-volt" />
          </span>
        ))}
      </div>
    </div>
  )
}

/** Decorative tech strip between the hero and Work. Full skill list lives in About. */
export function Marquee() {
  const flat = skills.filter((s) => s.group !== "Familiar with").flatMap((s) => s.items)
  const half = Math.ceil(flat.length / 2)
  return (
    <div aria-hidden="true" className="border-y border-line bg-ink/40 py-5 backdrop-blur-sm">
      <Row items={flat.slice(0, half)} speed={55} />
      <Row items={flat.slice(half)} reverse speed={60} />
    </div>
  )
}
