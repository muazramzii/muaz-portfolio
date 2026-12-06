import { Award, GraduationCap, Rocket, Code2, Zap, Users, ExternalLink } from 'lucide-react'
import { achievements } from '../data.js'
import { Reveal } from './ui.jsx'

const ICONS = { Award, GraduationCap, Rocket, Code2, Zap, Users }

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="container-x">
        <div className="mb-13 max-w-[680px]" style={{ marginBottom: 52 }}>
          <Reveal><span className="eyebrow">05 — Recognition</span></Reveal>
          <Reveal delay={0.05}><h2 className="mt-4 text-[clamp(1.9rem,4.4vw,3rem)]">Achievements & milestones</h2></Reveal>
          <Reveal delay={0.1}>
            <p className="mt-3.5 text-[1.05rem] text-muted">
              A collection of academic achievements, technical competitions, leadership experiences and milestones throughout my academic journey.
            </p>
          </Reveal>
        </div>

        <ul className="grid gap-[18px] md:grid-cols-2 lg:grid-cols-3">
          {achievements.map((a, i) => {
            const Icon = ICONS[a.icon] || Award
            return (
              <li key={a.title} className="flex">
                <Reveal delay={(i % 3) * 0.07} className="flex w-full">
                  <article className="card flex h-full w-full flex-col p-[26px] hover:-translate-y-1.5 hover:border-[var(--accent)]">
                    <div className="mb-[18px] flex items-center gap-3">
                      <div className="grid h-[46px] w-[46px] shrink-0 place-items-center rounded-xl" style={{ background: 'var(--gradient)', color: '#04110f' }}>
                        <Icon size={22} aria-hidden="true" />
                      </div>
                      <span
                        className="rounded-md px-2.5 py-1 font-mono text-[0.66rem] uppercase leading-tight tracking-[0.08em]"
                        style={{ background: 'color-mix(in srgb, var(--accent) 14%, transparent)', color: 'var(--accent)' }}
                      >
                        {a.category}
                      </span>
                    </div>

                    <h3 className="text-[1.1rem] leading-snug">{a.title}</h3>
                    <p className="mt-1.5 font-mono text-[0.76rem] leading-relaxed text-accent">{a.org}</p>

                    {a.meta?.length > 0 && (
                      <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Details">
                        {a.meta.map((m) => (
                          <li key={m} className="rounded-md px-2 py-1 font-mono text-[0.68rem]" style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', color: 'var(--muted)' }}>
                            {m}
                          </li>
                        ))}
                      </ul>
                    )}

                    <p className="mt-3.5 text-[0.9rem] text-muted">{a.desc}</p>

                    {a.impact && (
                      <p className="mt-3 border-l-2 pl-3 text-[0.88rem] text-muted" style={{ borderColor: 'var(--accent)' }}>
                        {a.impact}
                      </p>
                    )}

                    {a.link && (
                      <a
                        href={a.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${a.link.label} (opens in a new tab)`}
                        className="mt-auto inline-flex items-center gap-1.5 pt-4 font-mono text-[0.82rem] text-muted transition-colors hover:text-[var(--accent)]"
                      >
                        <ExternalLink size={15} aria-hidden="true" /> {a.link.label}
                      </a>
                    )}
                  </article>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
