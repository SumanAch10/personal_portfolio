import { Github, Linkedin, Mail, Terminal } from 'lucide-react'

const socialLinks = [
  { icon: Github, href: 'https://github.com/SumanAch10', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/suman-acharya-b0844627b/', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:contact.sumanacharya@gmail.com', label: 'Email' },
]

export default function Footer() {
  return (
    <footer className="border-t border-[#1e1e1e] bg-background">
      <div className="max-w-5xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-text-muted text-sm">
          <Terminal size={14} className="text-accent" />
          <span>© {new Date().getFullYear()} — Built with React &amp; Flask</span>
        </div>

        <div className="flex items-center gap-5">
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-text-muted hover:text-text-primary transition-colors duration-200"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
