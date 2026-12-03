import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import type { Project } from '../data/portfolioData'
import { GithubIcon } from './icons'
import { ProjectImage } from './Projects'

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/10 bg-surface"
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              autoFocus
              aria-label="Close project details"
              className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-bg/80 backdrop-blur hover:text-accent"
            >
              <X size={20} />
            </button>

            <ProjectImage project={project} className="h-56 w-full" />
            <div className="p-6 sm:p-8">
              <span className="rounded-full bg-violet/15 px-3 py-1 text-xs text-violet">{project.category}</span>
              <h3 className="mt-3 text-2xl font-bold sm:text-3xl">{project.title}</h3>
              <p className="mt-4 text-muted">{project.description}</p>
              <p className="mt-3 text-muted">{project.details}</p>

              <h4 className="mt-6 text-sm font-semibold">Technologies used</h4>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.technologies.length > 0 ? (
                  project.technologies.map((t) => (
                    <li key={t} className="rounded-lg border border-white/10 px-3 py-1 text-sm text-muted">
                      {t}
                    </li>
                  ))
                ) : (
                  <li className="text-sm text-muted">Technologies to be added</li>
                )}
              </ul>

              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-8 inline-flex min-h-11 items-center gap-2 rounded-full px-6 font-semibold"
                >
                  <GithubIcon size={18} /> View repository
                </a>
              ) : (
                <p className="mt-8 text-sm text-muted">No public repository has been linked for this project yet.</p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
