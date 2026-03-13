import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Badge from './Badge'

export default function BlogCard({ post, index = 0 }) {
  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group block bg-surface border border-[#1e1e1e] rounded-lg p-6 hover:border-[#2a2a2a] hover:bg-surface-2 transition-all duration-200"
    >
      <div className="flex items-center gap-3 mb-3">
        <span className="font-mono text-xs text-accent uppercase tracking-widest">
          {post.category}
        </span>
        <span className="w-1 h-1 rounded-full bg-[#2a2a2a]" />
        <span className="font-mono text-xs text-text-muted">{formattedDate}</span>
      </div>

      <h3 className="text-base font-semibold text-text-primary leading-snug mb-3 group-hover:text-accent transition-colors duration-200">
        {post.title}
      </h3>

      <p className="text-sm text-text-secondary leading-relaxed mb-4 line-clamp-3">
        {post.excerpt}
      </p>

      <div className="flex items-center justify-between">
        <div className="flex flex-wrap gap-1.5">
          {post.tags.slice(0, 3).map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
        <span className="flex items-center gap-1 text-xs text-text-muted group-hover:text-accent transition-colors duration-200 flex-shrink-0 ml-3">
          Read <ArrowRight size={12} />
        </span>
      </div>
    </Link>
  )
}
