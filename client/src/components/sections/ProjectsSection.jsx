import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Github, ExternalLink, ArrowRight } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import projectsData from '../../data/projects.json'

function ProjectCard({ project, index, isInView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.1, ease: 'easeOut' }}
      whileHover={{ y: -5 }}
      className="group relative bg-surface border border-[#1e1e1e] rounded-lg p-6 flex flex-col gap-4
                 transition-colors duration-300 hover:border-accent/25 card-shimmer"
    >
      {/* Top accent line that grows on hover */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-accent rounded-t-lg scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

      {/* Category */}
      <p className="font-mono text-xs text-accent uppercase tracking-widest">
        {project.category}
      </p>

      {/* Title */}
      <h3 className="text-base font-semibold text-text-primary leading-snug group-hover:text-accent transition-colors duration-200">
        {project.title}
      </h3>

      {/* Description */}
      <p className="text-text-secondary text-sm leading-relaxed">
        {project.description}
      </p>

      {/* Bullets */}
      <ul className="space-y-1.5 flex-1">
        {project.bullets.map((point, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
            <span className="text-accent mt-[5px] flex-shrink-0 text-xs">▸</span>
            <span>{point}</span>
          </li>
        ))}
      </ul>

      {/* Stack */}
      <div className="flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <motion.span
            key={tech}
            whileHover={{ scale: 1.06 }}
            className="inline-block font-mono text-xs px-2.5 py-1 bg-surface-2 text-text-secondary border border-[#2a2a2a] rounded cursor-default"
          >
            {tech}
          </motion.span>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-2 pt-1 border-t border-[#1e1e1e]">
        <a href={project.github} target="_blank" rel="noopener noreferrer">
          <Button variant="ghost" size="sm">
            <Github size={13} />
            GitHub
          </Button>
        </a>
        {project.live && (
          <a href={project.live} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="sm">
              <ExternalLink size={13} />
              Live Demo
            </Button>
          </a>
        )}
      </div>
    </motion.div>
  )
}

export default function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" className="section-divider">
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <SectionHeading
            label="Projects"
            title="What I've built"
            subtitle="A selection of projects that demonstrate technical capability, practical purpose, and problem-solving depth."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {projectsData.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} isInView={isInView} />
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <motion.a
              href="https://github.com/SumanAch10"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <Button variant="outline" size="md">
                <Github size={15} />
                View all on GitHub
                <ArrowRight size={14} />
              </Button>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
