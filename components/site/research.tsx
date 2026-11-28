import { mlProjects, research } from "@/lib/data"
import { CountUp } from "./count-up"
import { InView } from "./in-view"
import { Reveal } from "./reveal"
import { SectionHeading } from "./section-heading"
import { Spotlight } from "./spotlight"

export function Research() {
  return (
    <section
      id="research"
      className="section-pad scroll-mt-16 border-y border-line bg-ink/55"
      aria-labelledby="research-title"
    >
      <div className="container-page">
        <SectionHeading id="research-title" title="Research and applied ML">
          Benchmarking how well transformer models detect fake news, plus classification and explainability projects.
        </SectionHeading>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-5">
            <h3 className="text-2xl font-semibold md:text-3xl">{research.title}</h3>
            <p className="mt-5 text-mist">{research.summary}</p>

            <h4 className="mt-9 font-display text-lg font-semibold">Metrics</h4>
            <p className="mt-3 text-[0.97rem] text-mist">{research.metrics.join(", ")}</p>

            <h4 className="mt-8 font-display text-lg font-semibold">Stack</h4>
            <p className="mt-3 text-[0.97rem] text-mist">{research.stack.join(", ")}</p>
          </div>

          <InView className="min-w-0 lg:col-span-7">
            <div className="overflow-x-auto rounded-2xl border border-line bg-midnight/60">
              <table className="w-full min-w-[34rem] border-collapse text-left">
                <caption className="sr-only">Best fake-news classification results by sample size</caption>
                <thead>
                  <tr className="border-b border-line text-sm text-mist">
                    <th scope="col" className="px-5 py-4 font-medium">Sample</th>
                    <th scope="col" className="px-5 py-4 font-medium">Best model</th>
                    <th scope="col" className="px-5 py-4 font-medium">Accuracy</th>
                    <th scope="col" className="px-5 py-4 font-medium">F1</th>
                  </tr>
                </thead>
                <tbody>
                  {research.results.map((r) => (
                    <tr key={r.sample} className="border-b border-line last:border-0 align-top">
                      <th scope="row" className="px-5 py-6 text-left font-medium">
                        {r.sample}
                        <span className="mt-1 block text-sm font-normal text-mist">{r.note}</span>
                      </th>
                      <td className="px-5 py-6 text-paper/90">{r.model}</td>
                      <td className="px-5 py-6">
                        <span className="font-display text-2xl font-semibold tabular-nums"><CountUp to={r.accuracy} suffix="%" /></span>
                        <div className="bar mt-3 h-1.5 w-28 overflow-hidden rounded-full bg-line" aria-hidden>
                          <span style={{ "--w": `${r.accuracy}%` } as React.CSSProperties} />
                        </div>
                      </td>
                      <td className="px-5 py-6">
                        <span className="font-display text-2xl font-semibold tabular-nums"><CountUp to={r.f1} /></span>
                        <div className="bar mt-3 h-1.5 w-28 overflow-hidden rounded-full bg-line" aria-hidden>
                          <span style={{ "--w": `${r.f1}%` } as React.CSSProperties} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-mist">Bars are drawn on a 0 to 100 scale.</p>

            <h4 className="mt-10 font-display text-lg font-semibold">Models compared</h4>
            <ul className="mt-4 flex flex-wrap gap-2">
              {research.models.map((m) => (
                <li key={m} className="rounded-md border border-line bg-midnight/50 px-2.5 py-1 text-[0.8rem] leading-5 text-paper/90">
                  {m}
                </li>
              ))}
            </ul>
          </InView>
        </div>

        <div className="mt-24">
          <h3 className="text-2xl font-semibold md:text-3xl">Applied ML projects</h3>
          <Reveal><ul className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
            {mlProjects.map((p) => (
              <Spotlight as="li" key={p.title} className="flex flex-col bg-midnight p-7 transition-colors hover:bg-ink">
                <h4 className="font-display text-xl font-semibold tracking-tight">{p.title}</h4>
                <p className="mt-3 text-[0.97rem] text-mist">{p.what}</p>
                <p className="mt-5 text-[0.97rem] font-medium text-ice">{p.result}</p>
                <p className="mt-auto pt-5 text-sm text-mist">{p.stack.join(", ")}</p>
              </Spotlight>
            ))}
          </ul></Reveal>
        </div>
      </div>
    </section>
  )
}
