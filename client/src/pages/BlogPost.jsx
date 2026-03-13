import { useParams, Link, Navigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Badge from '../components/ui/Badge'
import PageTransition from '../components/PageTransition'
import postsData from '../data/posts.json'

function renderBlock(block, i) {
  switch (block.type) {
    case 'heading':
      return (
        <h2 key={i} className="text-xl font-semibold text-text-primary mt-10 mb-4 tracking-tight">
          {block.text}
        </h2>
      )
    case 'paragraph':
      return (
        <p key={i} className="text-text-secondary leading-relaxed mb-5">
          {block.text}
        </p>
      )
    case 'list':
      return (
        <ul key={i} className="space-y-2 mb-5 pl-1">
          {block.items.map((item, j) => (
            <li key={j} className="flex items-start gap-2 text-text-secondary text-sm leading-relaxed">
              <span className="text-accent mt-[5px] flex-shrink-0 text-xs">▸</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )
    default:
      return null
  }
}

export default function BlogPost() {
  const { slug } = useParams()
  const post = postsData.find((p) => p.slug === slug)

  if (!post) return <Navigate to="/blog" replace />

  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <PageTransition>
    <div className="min-h-screen bg-background pt-24 pb-24">
      <div className="max-w-2xl mx-auto px-6">
        {/* Back link */}
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text-primary transition-colors duration-200 mb-10"
        >
          <ArrowLeft size={14} />
          All posts
        </Link>

        {/* Meta */}
        <div className="flex items-center gap-3 mb-5">
          <span className="font-mono text-xs text-accent uppercase tracking-widest">
            {post.category}
          </span>
          <span className="w-1 h-1 rounded-full bg-[#2a2a2a]" />
          <span className="font-mono text-xs text-text-muted">{formattedDate}</span>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-semibold text-text-primary leading-tight tracking-tight mb-5">
          {post.title}
        </h1>

        {/* Excerpt */}
        <p className="text-text-secondary text-base leading-relaxed mb-6 border-l-2 border-accent pl-4 italic">
          {post.excerpt}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-10 pb-10 border-b border-[#1e1e1e]">
          {post.tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>

        {/* Content */}
        <article className="prose-custom">
          {post.content.map((block, i) => renderBlock(block, i))}
        </article>

        {/* Footer nav */}
        <div className="mt-14 pt-8 border-t border-[#1e1e1e]">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text-primary transition-colors duration-200"
          >
            <ArrowLeft size={14} />
            Back to all posts
          </Link>
        </div>
      </div>
    </div>
    </PageTransition>
  )
}
