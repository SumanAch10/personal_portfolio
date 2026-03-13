import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import BlogCard from '../ui/BlogCard'
import Button from '../ui/Button'
import postsData from '../../data/posts.json'

export default function BlogSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  const latestPosts = postsData.slice(0, 3)

  return (
    <section id="blog" className="section-divider">
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <SectionHeading
            label="Writing"
            title="Thoughts & reflections"
            subtitle="Technical deep dives, lessons from projects, and ideas I'm working through."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {latestPosts.map((post, i) => (
              <motion.div
                key={post.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
              >
                <BlogCard post={post} />
              </motion.div>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <Link to="/blog">
              <Button variant="outline" size="md">
                All posts
                <ArrowRight size={14} />
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
