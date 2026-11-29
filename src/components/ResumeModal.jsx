import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Download, ExternalLink } from 'lucide-react'
import { profile } from '../data.js'

// Pages are shown as images because phone browsers do not reliably render a PDF inside a page.
export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    if (open) {
      document.addEventListener('keydown', onKey)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[300] grid place-items-center p-3 sm:p-6"
          style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(6px)' }}
        >
          <motion.div
            initial={{ y: 24, scale: 0.97, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 24, scale: 0.97, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Resume preview"
            className="flex max-h-[92vh] w-full max-w-[860px] flex-col overflow-hidden rounded-[22px]"
            style={{ background: 'var(--surface)', border: '1px solid var(--border-strong)' }}
          >
            <div className="flex flex-wrap items-center gap-3 px-4 py-3 sm:px-5" style={{ borderBottom: '1px solid var(--border)' }}>
              <h3 className="mr-auto text-[1.1rem]">Resume</h3>
              <button
                onClick={onClose}
                aria-label="Close"
                className="order-2 grid h-[38px] w-[38px] place-items-center rounded-[10px] transition-transform duration-200 hover:rotate-90 sm:order-last"
                style={{ background: 'var(--surface-2)', border: '1px solid var(--border-strong)', color: 'var(--text)' }}
              >
                <X size={18} />
              </button>
              <div className="order-3 flex w-full gap-2.5 sm:order-2 sm:w-auto">
                <a href={profile.resume} download className="btn btn-primary flex-1 justify-center whitespace-nowrap sm:flex-none" style={{ padding: '10px 12px' }}>
                  <Download size={16} className="shrink-0" /> Download PDF
                </a>
                <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn btn-ghost flex-1 justify-center whitespace-nowrap sm:flex-none" style={{ padding: '10px 12px' }}>
                  Open PDF <ExternalLink size={15} />
                </a>
              </div>
            </div>

            <div className="overflow-y-auto overscroll-contain p-3 sm:p-5" style={{ background: 'var(--surface-2)' }}>
              {profile.resumePages.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt={`Resume, page ${i + 1} of ${profile.resumePages.length}`}
                  className="mx-auto mb-4 block h-auto w-full rounded-lg bg-white shadow-lg last:mb-0"
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
