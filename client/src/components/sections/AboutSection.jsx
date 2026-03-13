import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import SectionHeading from '../ui/SectionHeading'
import { PROFILE_PHOTO } from '../../config/assets'

export default function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="section-divider">
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <SectionHeading label="About" title="Who I am" />

          <div className="grid md:grid-cols-5 gap-12 items-start">
            <div className="md:col-span-3 space-y-5">
              {[
                `I'm a Computer Science student with a strong focus on backend systems,
                applied machine learning, and software automation. I enjoy working on
                problems that sit at the intersection of engineering rigor and real-world
                impact — building things that are reliable, efficient, and worth maintaining.`,
                `My technical interests span API design, data pipelines, predictive modeling,
                and systems that scale. I gravitate toward projects where architecture decisions
                matter — where the right design unlocks capability and the wrong one creates debt.`,
                `Outside of building, I write about what I'm learning — technical notes,
                project reflections, and ideas I'm working through. Writing is how I
                make sure I actually understand what I've built.`,
              ].map((text, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.15 + i * 0.1, ease: 'easeOut' }}
                  className="text-text-secondary leading-relaxed text-base"
                >
                  {text}
                </motion.p>
              ))}

              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="pt-4 flex flex-wrap gap-6 text-sm"
              >
                {[
                  ['Focus', 'Backend · AI/ML · Automation'],
                  ['Status', 'Open to internships 2026–2027'],
                  ['Location', 'Available remotely'],
                ].map(([label, value]) => (
                  <div key={label}>
                    <span className="font-mono text-xs text-text-muted uppercase tracking-widest block mb-1">
                      {label}
                    </span>
                    <span className="text-text-primary">{value}</span>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Photo with clip-path wipe-in */}
            <div className="md:col-span-2 flex justify-center md:justify-end">
              <motion.div
                initial={{ clipPath: 'inset(100% 0% 0% 0%)', opacity: 0 }}
                animate={isInView ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="w-56 h-56 md:w-64 md:h-64 rounded-lg overflow-hidden border border-[#2a2a2a] flex-shrink-0"
              >
                <motion.img
                  src={PROFILE_PHOTO}
                  alt="Profile"
                  className="w-full h-full object-cover object-top"
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.4 }}
                />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
