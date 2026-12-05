import { useParams, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import PageLayout from '../components/common/PageLayout'
import Container from '../components/common/Container'
import { articles } from '../data/content'

export default function ArticleDetails() {
  const { articleId } = useParams()
  const article = articles.find((item) => item.id === articleId)
  if (!article) return <PageLayout title="Article Not Found"><section className="section"><Container><h1>Article not found</h1><Link to="/insights">Back to Insights</Link></Container></section></PageLayout>

  return (
    <PageLayout title={article.title} description={article.excerpt}>
      <article>
        <header className="article-hero"><Container><Link className="back-link" to="/insights"><ArrowLeft size={16} /> Back to Insights</Link><p className="eyebrow eyebrow--light">{article.category}</p><h1>{article.title}</h1><div className="article-hero__meta"><span>{article.date}</span><span>{article.readTime}</span></div></Container></header>
        <div className="article-body"><Container><p className="article-lede">{article.excerpt}</p><p className="sample-label">Sample article template — content requires firm approval.</p><h2>Overview</h2><p>This page demonstrates the editorial article layout for approved firm insights. Before publication, the relevant subject matter should be reviewed for accuracy, currency and compliance with applicable professional guidelines.</p><h2>What to consider</h2><p>Organised information, accurate records and an understanding of the applicable requirements are important foundations for making informed financial decisions. Individual circumstances may vary and professional guidance should be sought for matters specific to a business or individual.</p><h2>Professional guidance</h2><p>For guidance relevant to your circumstances, please contact the office to discuss the matter and scope of assistance.</p></Container></div>
      </article>
    </PageLayout>
  )
}
