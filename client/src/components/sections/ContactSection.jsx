import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, Github, Linkedin, Send, CheckCircle, AlertCircle } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import Button from '../ui/Button'
import { useContactForm } from '../../hooks/useContactForm'

const socialLinks = [
  { icon: Mail, label: 'contact.sumanacharya@gmail.com', href: 'mailto:contact.sumanacharya@gmail.com' },
  { icon: Github, label: 'github.com/SumanAch10', href: 'https://github.com/SumanAch10' },
  { icon: Linkedin, label: 'linkedin.com/in/suman-acharya', href: 'https://www.linkedin.com/in/suman-acharya-b0844627b/' },
]

function InputField({ label, id, type = 'text', ...props }) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-mono text-text-muted uppercase tracking-widest mb-2">
        {label}
      </label>
      <input
        id={id}
        type={type}
        className="w-full bg-surface-2 border border-[#2a2a2a] rounded-md px-4 py-2.5 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-accent transition-colors duration-200"
        {...props}
      />
    </div>
  )
}

function TextareaField({ label, id, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-mono text-text-muted uppercase tracking-widest mb-2">
        {label}
      </label>
      <textarea
        id={id}
        rows={5}
        className="w-full bg-surface-2 border border-[#2a2a2a] rounded-md px-4 py-2.5 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-accent transition-colors duration-200 resize-none"
        {...props}
      />
    </div>
  )
}

export default function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const { form, status, errorMessage, handleChange, handleSubmit, reset } = useContactForm()

  return (
    <section id="contact" className="section-divider">
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <SectionHeading
            label="Contact"
            title="Get in touch"
            subtitle="Open to internship opportunities for 2026 and 2027, research collaborations, project discussions, and technical conversations."
          />

          <div className="grid md:grid-cols-5 gap-12">
            {/* Form */}
            <div className="md:col-span-3">
              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-surface border border-green-500/20 rounded-lg p-8 text-center"
                >
                  <CheckCircle size={36} className="text-green-400 mx-auto mb-4" />
                  <h3 className="text-text-primary font-semibold text-lg mb-2">Message sent</h3>
                  <p className="text-text-secondary text-sm mb-6">
                    Thanks for reaching out. I'll get back to you within a few days.
                  </p>
                  <Button variant="outline" size="sm" onClick={reset}>
                    Send another
                  </Button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <InputField
                      label="Name"
                      id="name"
                      name="name"
                      placeholder="Your name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                    <InputField
                      label="Email"
                      id="email"
                      type="email"
                      name="email"
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <InputField
                    label="Subject"
                    id="subject"
                    name="subject"
                    placeholder="Internship opportunity, collaboration, etc."
                    value={form.subject}
                    onChange={handleChange}
                    required
                  />
                  <TextareaField
                    label="Message"
                    id="message"
                    name="message"
                    placeholder="Your message..."
                    value={form.message}
                    onChange={handleChange}
                    required
                  />

                  {status === 'error' && (
                    <div className="flex items-center gap-2 text-sm text-red-400 bg-red-400/10 border border-red-400/20 rounded-md px-4 py-3">
                      <AlertCircle size={15} />
                      {errorMessage}
                    </div>
                  )}

                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    disabled={status === 'loading'}
                    className="w-full justify-center"
                  >
                    {status === 'loading' ? (
                      'Sending...'
                    ) : (
                      <>
                        <Send size={15} />
                        Send message
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>

            {/* Sidebar */}
            <div className="md:col-span-2 space-y-8">
              <div>
                <p className="font-mono text-xs text-text-muted uppercase tracking-widest mb-4">
                  Direct links
                </p>
                <div className="space-y-3">
                  {socialLinks.map(({ icon: Icon, label, href }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-text-secondary hover:text-text-primary transition-colors duration-200 group"
                    >
                      <Icon size={16} className="text-text-muted group-hover:text-accent transition-colors duration-200 flex-shrink-0" />
                      <span className="text-sm break-all">{label}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="bg-surface border border-[#1e1e1e] rounded-lg p-5">
                <p className="text-sm text-text-secondary leading-relaxed">
                  Available for internship conversations for 2026 and 2027.
                  Response time is usually within 2–3 business days.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
