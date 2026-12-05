import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function ArticleCard({ article, featured = false }) {
  return (
    <article className={`article-card ${featured ? 'article-card--featured' : ''}`}>
      <div className="article-card__meta">
        <span>{article.category}</span><span>{article.date}</span><span>{article.readTime}</span>
      </div>
      <h3>{article.title}</h3>
      <p>{article.excerpt}</p>
      <Link to={`/insights/${article.id}`} className="text-link">Read Article <ArrowRight size={15} /></Link>
    </article>
  )
}
