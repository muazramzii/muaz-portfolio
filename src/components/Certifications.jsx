import { useId, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Sparkles, ShieldCheck, TrendingUp, Scale, MessageSquareText, Zap, BrainCircuit, BarChart3,
  ClipboardCheck, Smartphone, Layers, Bug, Globe, HardDrive, Flame, Hand, Clapperboard,
  ChevronDown, ExternalLink,
} from 'lucide-react'
import { certificationGroups } from '../data.js'
import { Reveal, Portrait } from './ui.jsx'

const ICONS = {
  Sparkles, ShieldCheck, TrendingUp, Scale, MessageSquareText, Zap, BrainCircuit, BarChart3,
  ClipboardCheck, Smartphone, Layers, Bug, Globe, HardDrive, Flame, Hand, Clapperboard,
}

const total = certificationGroups.reduce((n, g) => n + g.items.length, 0)
const issuers = [...new Set(certificationGroups.flatMap((g) => g.items.map((c) => c.issuer)))]

function CertCard({ cert }) {
  const Icon = ICONS[cert.icon] || Sparkles
  return (
    <li
      className="flex gap-3 rounded-xl p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]"
      style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}
    >
      <div
        className="grid h-9 w-9 shrink-0 place-items-center rounded-lg"
        style={{ background: 'color-mix(in srgb, var(--accent) 14%, transparent)', color: 'var(--accent)' }}
      >
        <Icon size={18} aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <h4 className="text-[0.92rem] font-semibold leading-snug">{cert.title}</h4>
        <p className="mt-1 font-mono text-[0.72rem] text-muted">{cert.issuer} · {cert.date}</p>
        {cert.credentialId && (
          <p className="mt-0.5 break-all font-mono text-[0.7rem] text-muted">
            ID: <span className="select-all text-[var(--text)]">{cert.credentialId}</span>
          </p>
        )}
        {cert.url && (
          <a
            href={cert.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1.5 inline-flex items-center gap-1 font-mono text-[0.72rem] text-accent hover:underline"
          >
            View credential <ExternalLink size={12} aria-hidden="true" />
          </a>
        )}
      </div>
    </li>
  )
}

function Group({ group, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen)
  const panelId = useId()
  const Icon = ICONS[group.icon] || Sparkles
  const providers = [...new Set(group.items.map((c) => c.issuer))].join(', ')

  return (
    <div className="card overflow-hidden">
      <h3>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={panelId}
          className="flex w-full items-center gap-3.5 p-5 text-left transition-colors duration-200 hover:bg-[var(--surface-2)] sm:px-6"
        >
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl" style={{ background: 'var(--gradient)', color: '#04110f' }}>
            <Icon size={21} aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[1.05rem] font-semibold leading-snug">{group.title}</span>
            <span className="mt-0.5 block font-mono text-[0.74rem] text-muted">
              {group.items.length} {group.items.length === 1 ? 'certification' : 'certifications'} · {providers}
            </span>
          </span>
          <ChevronDown
            size={20}
            aria-hidden="true"
            className="shrink-0 text-muted transition-transform duration-300"
            style={{ transform: open ? 'rotate(180deg)' : 'none' }}
          />
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            key="panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 0.61, 0.36, 1] }}
            className="overflow-hidden"
          >
            <ul className="grid gap-3 px-5 pb-5 sm:grid-cols-2 sm:px-6 sm:pb-6 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
              {group.items.map((cert) => <CertCard key={cert.title} cert={cert} />)}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Certifications() {
  // Phones start with only the first group open so the section stays short.
  const wide = typeof window !== 'undefined' && window.innerWidth >= 768

  return (
    <section id="certifications" className="section bg-soft">
      {/* Wider than other sections on large screens: content further left, portrait further right, three cards a row */}
      <div className="container-x xl:max-w-[1400px]">
        {/* Desktop and tablet: content left (60%), portrait right (40%). Phones: heading, portrait, then cards. */}
        <div className="grid items-start gap-x-10 gap-y-9 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] xl:grid-cols-[minmax(0,1fr)_340px]">
          <div className="md:col-start-1 md:row-start-1">
            <Reveal><span className="eyebrow">06 — Professional Development</span></Reveal>
            <Reveal delay={0.05}><h2 className="mt-4 text-[clamp(1.9rem,4.4vw,3rem)]">Certifications & Learning</h2></Reveal>
            <Reveal delay={0.1}>
              <p className="mt-3.5 text-[1.05rem] text-muted">
                Continuous learning across artificial intelligence, cybersecurity, machine learning and mobile application development.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-5 font-mono text-[0.78rem] text-muted">
                <span className="text-accent">{total}</span> certifications · <span className="text-accent">{issuers.length}</span> providers ({issuers.join(', ')})
              </p>
            </Reveal>
          </div>

          <div
            className="md:sticky md:col-start-2 md:row-span-2 md:row-start-1 md:self-start"
            style={{ top: 'max(96px, calc(50vh - min(35vh, 320px)))' }}
          >
            <Portrait
              src="/images/profile/muaz-certifications.webp"
              alt="Muaz Ramzi seated on a block with a tablet and stylus"
              width={598}
              height={1333}
              side="right"
              className="w-full"
              imgClassName="w-auto max-w-full max-h-[400px] object-contain md:max-h-[min(70vh,640px)]"
            />
          </div>

          <div className="grid gap-[18px] md:col-start-1 md:row-start-2">
            {certificationGroups.map((group, i) => (
              <Reveal key={group.id} delay={i * 0.07}>
                <Group group={group} defaultOpen={wide || i === 0} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
