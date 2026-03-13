import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Download, FileText, ExternalLink } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import Button from '../ui/Button'
import { RESUME_FILE } from '../../config/assets'

export default function ResumeSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="resume" className="section-divider">
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <SectionHeading
            label="Resume"
            title="Download my resume"
            subtitle="Full details on projects, coursework, and technical skills. Open to internship opportunities for 2026 and 2027."
          />

          <div className="bg-surface border border-[#1e1e1e] rounded-lg p-8 max-w-xl">
            <div className="flex items-start gap-4 mb-7">
              <div className="w-12 h-12 bg-accent-dim border border-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <FileText size={22} className="text-accent" />
              </div>
              <div>
                <h3 className="text-text-primary font-semibold">Resume — 2025</h3>
                <p className="text-sm text-text-secondary mt-1">
                  Software engineering, backend systems, AI/ML projects, and academic background.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a href={RESUME_FILE} download>
                <Button variant="primary" size="md">
                  <Download size={15} />
                  Download PDF
                </Button>
              </a>
              <a href={RESUME_FILE} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="md">
                  <ExternalLink size={15} />
                  Open in browser
                </Button>
              </a>
            </div>

            <p className="text-xs text-text-muted mt-5 font-mono">
              Last updated: January 2025
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
