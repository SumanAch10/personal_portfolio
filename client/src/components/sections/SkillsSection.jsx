import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import SectionHeading from '../ui/SectionHeading'
import skillsData from '../../data/skills.json'

function AnimatedBadge({ children, delay }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay, ease: 'backOut' }}
      whileHover={{ scale: 1.08, y: -2 }}
      className="inline-block font-mono text-xs px-2.5 py-1 bg-surface-2 text-text-secondary border border-[#2a2a2a] rounded cursor-default select-none transition-colors duration-200 hover:border-accent hover:text-accent"
    >
      {children}
    </motion.span>
  )
}

export default function SkillsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" className="section-divider">
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <SectionHeading
            label="Skills"
            title="Technical toolkit"
            subtitle="Technologies I work with regularly. No ratings — if it's listed, I can use it."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillsData.map((group, i) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.07, ease: 'easeOut' }}
                whileHover={{ y: -3 }}
                className="bg-surface border border-[#1e1e1e] rounded-lg p-5 hover:border-accent/30 transition-colors duration-300 card-shimmer"
              >
                <h3 className="font-mono text-xs text-accent uppercase tracking-widest mb-4">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill, j) => (
                    <AnimatedBadge
                      key={skill}
                      delay={isInView ? i * 0.07 + j * 0.05 : 0}
                    >
                      {skill}
                    </AnimatedBadge>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
