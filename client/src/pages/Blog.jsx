import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { motion } from 'framer-motion'
import BlogCard from '../components/ui/BlogCard'
import PageTransition from '../components/PageTransition'
import postsData from '../data/posts.json'

const categories = ['All', ...new Set(postsData.map((p) => p.category))]

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered =
    activeCategory === 'All'
      ? postsData
      : postsData.filter((p) => p.category === activeCategory)

  return (
    <PageTransition>
    <div className="min-h-screen bg-background pt-24 pb-24">
      <div className="max-w-5xl mx-auto px-6">
        {/* Back link */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text-primary transition-colors duration-200 mb-10"
        >
          <ArrowLeft size={14} />
          Back to portfolio
        </Link>

        {/* Header */}
        <div className="mb-12">
          <p className="font-mono text-xs text-accent tracking-widest uppercase mb-3">Writing</p>
          <h1 className="text-4xl font-semibold text-text-primary tracking-tight mb-4">
            All posts
          </h1>
          <p className="text-text-secondary max-w-xl leading-relaxed">
            Technical notes, project reflections, and ideas I'm working through. A space for
            thinking out loud, carefully.
          </p>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-xs font-mono px-3 py-1.5 rounded border transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-accent-dim border-accent text-accent'
                  : 'bg-transparent border-[#2a2a2a] text-text-muted hover:border-[#3a3a3a] hover:text-text-secondary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Posts grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((post, i) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <BlogCard post={post} />
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-text-muted text-sm text-center py-16">No posts in this category yet.</p>
        )}
      </div>
    </div>
    </PageTransition>
  )
}
