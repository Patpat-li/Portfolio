import { GraduationCap } from 'lucide-react'
import { profile } from '../data/portfolioData'
import { Reveal, SectionHeading } from './Reveal'
import ProfilePhoto from './ProfilePhoto'

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHeading title="About Me" />
      <div className="grid items-center gap-12 md:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <div className="relative mx-auto max-w-xs">
            <div className="absolute -inset-2 rounded-[2rem] bg-gradient-to-br from-accent/40 to-violet/40 blur-xl" aria-hidden="true" />
            <div className="glass relative aspect-[4/5] overflow-hidden rounded-[2rem] p-2">
              <div className="h-full w-full overflow-hidden rounded-[1.5rem]">
                <ProfilePhoto />
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="max-w-xl text-lg text-muted">{profile.about}</p>

          <div className="glass mt-8 flex max-w-xl items-start gap-4 rounded-2xl p-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
              <GraduationCap size={24} />
            </div>
            <div>
              <h3 className="text-lg font-semibold">Education</h3>
              <p className="mt-1 text-muted">{profile.degree}</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {profile.interests.map((interest) => (
              <span key={interest} className="rounded-full border border-white/10 px-4 py-1.5 text-sm text-muted">
                {interest}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
