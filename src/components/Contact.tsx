import { useState, type ChangeEvent, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, CircleAlert, Mail, Send } from 'lucide-react'
import { profile } from '../data/portfolioData'
import { GithubIcon } from './icons'
import { Reveal } from './Reveal'

interface FormValues {
  name: string
  email: string
  subject: string
  message: string
}
type FormErrors = Partial<Record<keyof FormValues, string>>

const empty: FormValues = { name: '', email: '', subject: '', message: '' }
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(v: FormValues): FormErrors {
  const e: FormErrors = {}
  if (!v.name.trim()) e.name = 'Enter your full name.'
  if (!v.email.trim()) e.email = 'Enter your email address.'
  else if (!emailPattern.test(v.email.trim())) e.email = 'Enter a valid email address, like name@example.com.'
  if (!v.subject.trim()) e.subject = 'Enter a subject.'
  if (!v.message.trim()) e.message = 'Enter a message.'
  else if (v.message.trim().length < 10) e.message = 'Write at least 10 characters.'
  return e
}

const fields: { key: keyof FormValues; label: string; type: string; autoComplete?: string }[] = [
  { key: 'name', label: 'Full Name', type: 'text', autoComplete: 'name' },
  { key: 'email', label: 'Email Address', type: 'email', autoComplete: 'email' },
  { key: 'subject', label: 'Subject', type: 'text' },
]

export default function Contact() {
  const [values, setValues] = useState<FormValues>(empty)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const key = e.target.name as keyof FormValues
    setValues((v) => ({ ...v, [key]: e.target.value }))
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }))
    setStatus('idle')
  }

  // No backend exists, so the form opens the visitor's email app with the message pre-filled.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      setStatus('error')
      return
    }
    const body = `${values.message.trim()}\n\nFrom: ${values.name.trim()} (${values.email.trim()})`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(values.subject.trim())}&body=${encodeURIComponent(body)}`
    setStatus('success')
    setValues(empty)
  }

  const inputClass = (key: keyof FormValues) =>
    `w-full rounded-xl border bg-white/4 px-4 py-3 text-white placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none ${
      errors[key] ? 'border-red-400/70' : 'border-white/10'
    }`

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-24">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl">Let's Build Something Great Together.</h2>
          <div className="mt-4 h-1 w-14 rounded-full bg-gradient-to-r from-accent to-violet" />
          <p className="mt-5 max-w-md text-muted">
            Have a project idea, opportunity, or collaboration in mind? Feel free to reach out. I'm always interested in
            connecting with people and exploring new opportunities.
          </p>
          <div className="mt-8 space-y-4">
            <a href={`mailto:${profile.email}`} className="glass glass-hover flex items-center gap-4 rounded-2xl p-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent">
                <Mail size={20} />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-muted">Email</span>
                <span className="block truncate">{profile.email}</span>
              </span>
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass glass-hover flex items-center gap-4 rounded-2xl p-4"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet/15 text-violet">
                <GithubIcon size={20} />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-muted">GitHub</span>
                <span className="block truncate">github.com/Patpat-li</span>
              </span>
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} noValidate className="glass space-y-5 rounded-3xl p-6 sm:p-8">
            {fields.map(({ key, label, type, autoComplete }) => (
              <div key={key}>
                <label htmlFor={key} className="mb-2 block text-sm">{label}</label>
                <input
                  id={key}
                  name={key}
                  type={type}
                  autoComplete={autoComplete}
                  value={values[key]}
                  onChange={onChange}
                  aria-invalid={!!errors[key]}
                  aria-describedby={errors[key] ? `${key}-error` : undefined}
                  className={inputClass(key)}
                />
                {errors[key] && <p id={`${key}-error`} className="mt-1.5 text-sm text-red-300">{errors[key]}</p>}
              </div>
            ))}
            <div>
              <label htmlFor="message" className="mb-2 block text-sm">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={values.message}
                onChange={onChange}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'message-error' : undefined}
                className={`${inputClass('message')} resize-y`}
              />
              {errors.message && <p id="message-error" className="mt-1.5 text-sm text-red-300">{errors.message}</p>}
            </div>

            <motion.button
              type="submit"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="btn-primary inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full font-semibold"
            >
              <Send size={18} /> Send Message
            </motion.button>

            <div aria-live="polite">
              <AnimatePresence>
                {status === 'success' && (
                  <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-start gap-2 text-sm text-emerald-300">
                    <Check size={18} className="mt-0.5 shrink-0" />
                    Your email app should now open with the message ready to send. Nothing is stored on this site, so press send in your email app to deliver it.
                  </motion.p>
                )}
                {status === 'error' && (
                  <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-start gap-2 text-sm text-red-300">
                    <CircleAlert size={18} className="mt-0.5 shrink-0" />
                    Fix the highlighted fields and try again.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
