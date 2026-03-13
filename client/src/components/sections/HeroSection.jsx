import { ArrowDown, Github, Linkedin, Download, PenLine } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Button from '../ui/Button'
import { RESUME_FILE } from '../../config/assets'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: 'easeOut' },
})

export default function HeroSection() {
  function scrollTo(id) {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center relative overflow-hidden"
    >
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(#4f8ef7 1px, transparent 1px), linear-gradient(90deg, #4f8ef7 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Ambient radial glow */}
      <div
        className="absolute top-1/3 left-1/4 w-[600px] h-[400px] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(79,142,247,0.07) 0%, transparent 70%)',
        }}
      />

      <div className="section-container relative z-10 pt-32 pb-20">
        <motion.p
          {...fadeUp(0.1)}
          className="font-mono text-xs text-accent tracking-widest uppercase mb-6"
        >
          Software Engineering Student
        </motion.p>

        <motion.h1
          {...fadeUp(0.2)}
          className="text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-text-primary leading-[1.1] mb-6 glow-text"
        >
          Building systems
          <br />
          <span className="text-text-secondary font-normal">that actually work.</span>
          <span className="cursor-blink" />
        </motion.h1>

        <motion.p
          {...fadeUp(0.3)}
          className="text-text-secondary text-lg max-w-xl leading-relaxed mb-10"
        >
          CS student focused on backend engineering, applied AI, and automation.
          I build tools that solve real problems — and write about what I learn along the way.
        </motion.p>

        <motion.div
          {...fadeUp(0.4)}
          className="flex flex-wrap items-center gap-3"
        >
          {[
            {
              label: 'View Projects',
              variant: 'primary',
              onClick: () => scrollTo('#projects'),
            },
            {
              label: 'Get in Touch',
              variant: 'outline',
              onClick: () => scrollTo('#contact'),
            },
          ].map(({ label, variant, onClick }, i) => (
            <motion.div
              key={label}
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.15 }}
            >
              <Button variant={variant} size="lg" onClick={onClick}>
                {label}
              </Button>
            </motion.div>
          ))}

          <motion.div whileHover={{ scale: 1.03, y: -1 }} whileTap={{ scale: 0.97 }} transition={{ duration: 0.15 }}>
            <Link to="/blog">
              <Button variant="ghost" size="lg">
                <PenLine size={15} />
                Read My Writing
              </Button>
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.03, y: -1 }} whileTap={{ scale: 0.97 }} transition={{ duration: 0.15 }}>
            <a href={RESUME_FILE} target="_blank" rel="noopener noreferrer">
              <Button variant="ghost" size="lg">
                <Download size={15} />
                Resume
              </Button>
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          {...fadeUp(0.5)}
          className="flex items-center gap-4 mt-12"
        >
          {[
            { href: 'https://github.com/SumanAch10', label: 'GitHub', icon: Github },
            { href: 'https://www.linkedin.com/in/suman-acharya-b0844627b/', label: 'LinkedIn', icon: Linkedin },
          ].map(({ href, label, icon: Icon }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-text-muted hover:text-text-primary transition-colors duration-200"
              whileHover={{ scale: 1.2, y: -2 }}
              transition={{ duration: 0.15 }}
            >
              <Icon size={18} />
            </motion.a>
          ))}
          <span className="w-px h-4 bg-[#2a2a2a]" />
          <span className="text-xs text-text-muted font-mono">
            Open to internships · 2026 &amp; 2027
          </span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-text-muted font-mono tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <ArrowDown size={14} className="text-text-muted" />
        </motion.div>
      </motion.div>
    </section>
  )
}
