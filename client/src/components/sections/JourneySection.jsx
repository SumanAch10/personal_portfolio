import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Briefcase, GraduationCap, FlaskConical, Award } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import timelineData from '../../data/timeline.json'

const typeConfig = {
  education:   { icon: GraduationCap, color: 'text-blue-400',   bg: 'bg-blue-400/10 border-blue-400/20' },
  work:        { icon: Briefcase,     color: 'text-green-400',  bg: 'bg-green-400/10 border-green-400/20' },
  research:    { icon: FlaskConical,  color: 'text-purple-400', bg: 'bg-purple-400/10 border-purple-400/20' },
  achievement: { icon: Award,         color: 'text-amber-400',  bg: 'bg-amber-400/10 border-amber-400/20' },
}

function TimelineItem({ item, index, isInView, isLast }) {
  const config = typeConfig[item.type] || typeConfig.achievement
  const Icon = config.icon

  return (
    <motion.div
      initial={{ opacity: 0, x: -28 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.2 + index * 0.12, ease: 'easeOut' }}
      className="relative flex gap-5 pb-10 last:pb-0"
    >
      {/* Icon + line column */}
      <div className="relative flex flex-col items-center flex-shrink-0">
        {/* Icon with pulse on entry */}
        <motion.div
          initial={{ scale: 0, rotate: -15 }}
          animate={isInView ? { scale: 1, rotate: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.25 + index * 0.12, ease: 'backOut' }}
          className={`w-9 h-9 rounded-full border flex items-center justify-center ${config.bg} z-10`}
        >
          <Icon size={15} className={config.color} />
        </motion.div>

        {/* Animated connector line */}
        {!isLast && (
          <div className="w-px flex-1 mt-3 overflow-hidden bg-[#1e1e1e]">
            <motion.div
              className="w-full bg-gradient-to-b from-[#2a2a2a] to-[#1e1e1e]"
              initial={{ height: 0 }}
              animate={isInView ? { height: '100%' } : {}}
              transition={{ duration: 0.6, delay: 0.35 + index * 0.12, ease: 'easeOut' }}
            />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 pb-2 pt-1">
        <div className="flex flex-wrap items-center gap-2 mb-1">
          <span className="font-mono text-xs text-text-muted">{item.year}</span>
          <span className="w-1 h-1 rounded-full bg-[#2a2a2a]" />
          <span className="text-xs text-text-muted">{item.organization}</span>
        </div>
        <h3 className="text-base font-semibold text-text-primary mb-2">{item.title}</h3>
        <p className="text-sm text-text-secondary leading-relaxed">{item.description}</p>
      </div>
    </motion.div>
  )
}

export default function JourneySection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="journey" className="section-divider">
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <SectionHeading
            label="Journey"
            title="Experience & growth"
            subtitle="Education, work, and milestones that shaped how I think and build."
          />

          <div className="max-w-2xl">
            {timelineData.map((item, i) => (
              <TimelineItem
                key={i}
                item={item}
                index={i}
                isInView={isInView}
                isLast={i === timelineData.length - 1}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
