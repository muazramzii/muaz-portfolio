import { GraduationCap } from 'lucide-react'
import { facts, education } from '../data.js'
import { Reveal } from './ui.jsx'

export default function About() {
  return (
    <section id="about" className="section border-t" style={{ borderColor: 'var(--border-strong)' }}>
      <div className="container-x grid items-start gap-14 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Reveal><span className="eyebrow">01 — About</span></Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 text-[clamp(1.9rem,4.4vw,3rem)]">About me</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-[1.05rem] text-muted">
              I'm an IT undergraduate at UTHM with hands-on experience in full-stack development, REST APIs, database management and software testing.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-4 text-[1.05rem] text-muted">
              During my internship at Secure LabX, I progressed from backend development to independently handling full-stack development for a business application. My interests include software engineering, data analytics and applied AI.
            </p>
          </Reveal>

          <div className="mt-8 grid grid-cols-2 gap-3.5">
            {facts.map((f, i) => (
              <Reveal key={f.big} delay={i * 0.06}>
                <div className="card p-[18px] hover:-translate-y-1" style={{ borderRadius: 12 }}>
                  <b className="block font-display text-[1.45rem] text-strong">{f.big}</b>
                  <span className="text-[0.82rem] text-muted">{f.small}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.2}>
          <div className="card p-7">
            <h3 className="mb-6 flex items-center gap-2.5 text-[1.05rem]">
              <GraduationCap size={18} className="text-accent" /> Education
            </h3>
            {education.map((e, i) => (
              <div key={e.qualification} className={`relative pl-7 ${i === education.length - 1 ? '' : 'pb-7'}`}>
                {e.current ? (
                  <span className="absolute left-0 top-1.5 h-3 w-3 rounded-full" style={{ background: 'var(--accent)', boxShadow: '0 0 0 4px color-mix(in srgb, var(--accent) 22%, transparent)' }} />
                ) : (
                  <span className="absolute left-0 top-1.5 h-3 w-3 rounded-full" style={{ background: 'var(--bg)', border: '2px solid var(--muted)' }} />
                )}
                {i !== education.length - 1 && <span className="absolute bottom-0 left-[5.5px] top-[22px] w-px" style={{ background: 'var(--border)' }} />}
                <div className="font-mono text-[0.72rem] tracking-wide text-accent">{e.period}</div>
                <h4 className="my-1 text-[1rem] leading-snug">{e.qualification}</h4>
                <p className="text-[0.88rem] text-muted">{e.institution}</p>
                {e.achievement && <p className="mt-1 text-[0.88rem] font-medium text-strong">{e.achievement}</p>}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
